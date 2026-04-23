function fiftyFiftyExperiment() {
  return {
    probability: 50,
    history: [],
    wins: 0,
    losses: 0,
    lastResult: null,
    flipAnimating: false,
    customAmount: 100,
    
    currentWinStreak: 0,
    currentLossStreak: 0,
    longestWinStreak: 0,
    longestLossStreak: 0,
    
    get totalTrials() {
      return this.wins + this.losses;
    },
    
    get actualWinRate() {
      return this.totalTrials === 0 ? 0 : (this.wins / this.totalTrials) * 100;
    },
    
    get expectedWins() {
      return this.totalTrials * (this.probability / 100);
    },
    
    get deviationFromExpected() {
      return this.wins - this.expectedWins;
    },
    
    get deviationFromExpectedPct() {
      return this.totalTrials === 0 ? 0 : (this.deviationFromExpected / this.totalTrials) * 100;
    },
    
    get varianceScore() {
      if (this.totalTrials === 0) return 0;
      return Math.abs(this.deviationFromExpected) / Math.sqrt(this.totalTrials);
    },
    
    get recentResults() {
      return this.history.slice(-60).reverse();
    },
    
    updateProbabilityFromInput() {
      let val = this.probability;
      if (isNaN(val)) val = 50;
      if (val < 1) val = 1;
      if (val > 99) val = 99;
      this.probability = val;
      this.resetExperiment();
    },
    
    addResult(isWin) {
      if (isWin) {
        this.wins++;
        this.history.push(1);
        this.currentWinStreak++;
        this.currentLossStreak = 0;
        if (this.currentWinStreak > this.longestWinStreak) {
          this.longestWinStreak = this.currentWinStreak;
        }
      } else {
        this.losses++;
        this.history.push(0);
        this.currentLossStreak++;
        this.currentWinStreak = 0;
        if (this.currentLossStreak > this.longestLossStreak) {
          this.longestLossStreak = this.currentLossStreak;
        }
      }
    },
    
    runBatch(amount) {
      if (this.flipAnimating) return;
      if (isNaN(amount) || amount < 1) amount = 10;
      if (amount > 100000) amount = 100000;
      
      this.flipAnimating = true;
      
      const outcomeBox = this.$refs.outcomeBox;
      if (outcomeBox) outcomeBox.classList.add('outcome-flip');
      
      setTimeout(() => {
        const prob = this.probability / 100;
        let newWins = 0;
        let newLosses = 0;
        let newHistory = [...this.history];
        let winStreak = this.currentWinStreak;
        let lossStreak = this.currentLossStreak;
        let maxWin = this.longestWinStreak;
        let maxLoss = this.longestLossStreak;
        
        for (let i = 0; i < amount; i++) {
          const isWin = Math.random() < prob;
          if (isWin) {
            newWins++;
            newHistory.push(1);
            winStreak++;
            lossStreak = 0;
            if (winStreak > maxWin) maxWin = winStreak;
          } else {
            newLosses++;
            newHistory.push(0);
            lossStreak++;
            winStreak = 0;
            if (lossStreak > maxLoss) maxLoss = lossStreak;
          }
        }
        
        this.wins += newWins;
        this.losses += newLosses;
        this.history = newHistory;
        this.currentWinStreak = winStreak;
        this.currentLossStreak = lossStreak;
        this.longestWinStreak = maxWin;
        this.longestLossStreak = maxLoss;
        this.lastResult = newHistory[newHistory.length - 1];

        if (outcomeBox) {
          outcomeBox.classList.remove('outcome-flip');
          outcomeBox.classList.add('result-pulse');
          setTimeout(() => outcomeBox.classList.remove('result-pulse'), 500);
        }
        
        this.updateChart();
        this.flipAnimating = false;
        
        gsap.from('.glass-panel', { duration: 0.3, scale: 0.98, opacity: 0.9, clearProps: 'all' });
      }, 300);
    },
    
    resetExperiment() {
      if (this.flipAnimating) return;
      this.wins = 0;
      this.losses = 0;
      this.history = [];
      this.currentWinStreak = 0;
      this.currentLossStreak = 0;
      this.longestWinStreak = 0;
      this.longestLossStreak = 0;
      this.lastResult = null;
      this.updateChart();
      gsap.to('.glass-panel', { duration: 0.3, scale: 0.98, yoyo: true, repeat: 1 });
    },
    
    shareResults() {
      const text = `50/50 EXPERIMENT RESULTS
Target: ${this.probability}%
Trials: ${this.totalTrials.toLocaleString()}
Wins: ${this.wins.toLocaleString()} (${this.actualWinRate.toFixed(2)}%)
Losses: ${this.losses.toLocaleString()} (${(100 - this.actualWinRate).toFixed(2)}%)
Expected: ${this.expectedWins.toFixed(0)}
Deviation: ${this.deviationFromExpected.toLocaleString()} (${Math.abs(this.deviationFromExpectedPct).toFixed(2)}%)
Longest win streak: ${this.longestWinStreak}
Variance: ${this.varianceScore.toFixed(2)}`;
      
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          gsap.to('.glass-panel:last-child', { duration: 0.2, scale: 1.02, yoyo: true, repeat: 1 });
        }).catch(() => {
          alert('Copy failed. Select text manually.');
        });
      } else {
        alert('Copy manually from the log above.');
      }
    },
    
    initExperiment() {
      this.updateChart();
      gsap.from('.glass-panel', {
        duration: 0.5,
        y: 20,
        opacity: 0,
        stagger: 0.08,
        ease: 'power2.out'
      });
    },
    
    updateChart() {
      const canvas = document.getElementById('convergenceChart');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = width;
      canvas.height = height;
      
      ctx.clearRect(0, 0, width, height);
      
      if (this.history.length === 0) {
        ctx.fillStyle = '#64748b';
        ctx.font = '12px monospace';
        ctx.fillText('← Run trials to see convergence →', width/2 - 130, height/2);
        return;
      }
      
      const total = this.history.length;
      const maxPoints = Math.min(400, total);
      let step = Math.max(1, Math.floor(total / maxPoints));
      let points = [];
      let winsSoFar = 0;
      
      for (let i = 0; i < total; i += step) {
        const endIdx = Math.min(i + step, total);
        for (let j = i; j < endIdx; j++) {
          if (this.history[j] === 1) winsSoFar++;
        }
        points.push({ x: endIdx, y: (winsSoFar / endIdx) * 100 });
      }
      
      const margin = { top: 35, right: 35, bottom: 45, left: 60 };
      const plotWidth = width - margin.left - margin.right;
      const plotHeight = height - margin.top - margin.bottom;
      const maxX = total;
      const minY = Math.max(20, Math.min(80, this.probability - 30));
      const maxY = Math.min(80, Math.max(50, this.probability + 30));
      
      const getX = (xVal) => margin.left + (xVal / maxX) * plotWidth;
      const getY = (yVal) => margin.top + plotHeight - ((yVal - minY) / (maxY - minY)) * plotHeight;
      
      // Draw 50% baseline ONLY if probability is NOT 50% (to avoid duplication)
      if (this.probability !== 50) {
        ctx.beginPath();
        ctx.setLineDash([8, 6]);
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2;
        const yBaseline = getY(50);
        ctx.moveTo(margin.left, yBaseline);
        ctx.lineTo(margin.left + plotWidth, yBaseline);
        ctx.stroke();
        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 10px monospace';
        ctx.fillText('50% Baseline', margin.left + 8, yBaseline - 6);
      }
      
      // Draw target probability line (always show this)
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      const yTarget = getY(this.probability);
      ctx.moveTo(margin.left, yTarget);
      ctx.lineTo(margin.left + plotWidth, yTarget);
      ctx.stroke();
      
      // Label for target line
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 10px monospace';
      if (this.probability === 50) {
        ctx.fillText(`50% Target (True Random)`, margin.left + 8, yTarget + 14);
      } else {
        ctx.fillText(`${this.probability}% Target`, margin.left + 8, yTarget + 14);
      }
      ctx.setLineDash([]);
      
      // Actual data line
      ctx.beginPath();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 3;
      let first = true;
      for (let p of points) {
        const xCoord = getX(p.x);
        const yCoord = getY(p.y);
        if (first) {
          ctx.moveTo(xCoord, yCoord);
          first = false;
        } else {
          ctx.lineTo(xCoord, yCoord);
        }
      }
      ctx.stroke();
      
      // Add dots at data points
      for (let p of points.slice(-30)) {
        ctx.beginPath();
        ctx.fillStyle = '#10b981';
        ctx.arc(getX(p.x), getY(p.y), 3, 0, 2*Math.PI);
        ctx.fill();
      }
      
      // Current marker
      const currentY = this.actualWinRate;
      if (currentY >= minY && currentY <= maxY) {
        ctx.beginPath();
        ctx.fillStyle = '#ffffff';
        ctx.arc(getX(total), getY(currentY), 7, 0, 2*Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.5;
        ctx.arc(getX(total), getY(currentY), 7, 0, 2*Math.PI);
        ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`Now: ${currentY.toFixed(1)}%`, getX(total) + 10, getY(currentY) - 5);
      }
      
      // Axes
      ctx.beginPath();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.moveTo(margin.left, margin.top);
      ctx.lineTo(margin.left, margin.top + plotHeight);
      ctx.lineTo(margin.left + plotWidth, margin.top + plotHeight);
      ctx.stroke();
      
      ctx.fillStyle = '#64748b';
      ctx.font = '9px monospace';
      ctx.fillText('Number of Trials →', margin.left + plotWidth - 80, margin.top + plotHeight + 20);
      
      ctx.save();
      ctx.translate(20, margin.top + plotHeight/2);
      ctx.rotate(-Math.PI/2);
      ctx.fillStyle = '#64748b';
      ctx.font = '9px monospace';
      ctx.fillText('Win Percentage (%)', -35, 0);
      ctx.restore();
    }
  };
}

window.addEventListener('resize', () => {
  if (window._fiftyFiftyExperiment) setTimeout(() => window._fiftyFiftyExperiment.updateChart(), 100);
});

document.addEventListener('alpine:init', () => {
  Alpine.data('fiftyFiftyExperiment', fiftyFiftyExperiment);
});

setTimeout(() => {
  const el = document.querySelector('[x-data]');
  if (el && el._x_dataStack) window._fiftyFiftyExperiment = el._x_dataStack[0];
}, 200);
