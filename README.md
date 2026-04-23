# The 50/50 Experiment

_An interactive probability simulator for exploring randomness, streaks, and statistical convergence._

![5050](https://raw.githubusercontent.com/michaelsboost/5050/main/imgs/screenshot.png)

[![MIT License](https://img.shields.io/github/license/michaelsboost/5050)](LICENSE) [![GitHub Stars](https://img.shields.io/github/stars/michaelsboost/5050)](https://github.com/michaelsboost/5050/stargazers) [![GitHub Issues](https://img.shields.io/github/issues/michaelsboost/5050)](https://github.com/michaelsboost/5050/issues)

---

## 🧪 About the Project

The **50/50 Experiment** is an interactive probability simulator that lets you explore how randomness behaves over time.

Set a custom win probability, run thousands of simulated trials, and watch real-time results converge toward expected outcomes. Track streaks, variance, deviation, and long-term statistical behavior through live visualizations.

This project helps visualize concepts like:

- Law of Large Numbers  
- Random variance  
- Probability drift  
- Streak probability  
- Statistical convergence  

---

## 🌟 Features

- 🎯 Custom probability control (1%–99%)
- 🔁 Single + batch simulations (up to 100,000+ trials)
- 📈 Live convergence chart
- 📊 Win/loss tracking system
- 🔥 Win & loss streak detection
- 📉 Variance scoring (deviation from expected)
- ⚖️ Expected vs actual comparison
- 📋 Recent results history (last 60 trials)
- 🔄 Reset experiment system
- 📤 Copy/export results tool
- 🎨 Canvas-based visualization engine
- ✨ Smooth UI animations

---

## 📊 Core Mechanics

Each trial follows a simple rule:

- Win if `Math.random() < probability`
- Otherwise loss

The system continuously tracks:

- Total wins & losses  
- Actual win rate  
- Expected wins  
- Deviation from expectation  
- Longest streaks  
- Variance score  

Over time, results visually converge toward theoretical probability.

---

## 📈 Key Insights

This experiment demonstrates real statistical behavior:

- Small samples are noisy and misleading  
- Large samples converge toward expected probability  
- Streaks are normal in randomness (not anomalies)  
- Variance decreases as sample size increases  
- Perception of randomness ≠ actual randomness  

---

## 🎮 How to Use

1. Set a probability (e.g. 50%, 55%, 70%)
2. Run single or batch trials
3. Watch the convergence chart update in real time
4. Compare actual results vs expected outcomes
5. Observe how randomness behaves over time

---

## 🛠️ Tech Stack

The 50/50 Experiment is built using lightweight frontend technologies:

- **Alpine.js** – Reactive UI logic
- **HTML5 Canvas** – Custom chart rendering
- **JavaScript (ES6+)** – Core simulation engine
- **GSAP** – UI animations and transitions
- **Tailwind CSS** – Styling and layout system

---

## 📦 Installation

```bash
git clone https://github.com/yourusername/50-50-experiment.git
cd 50-50-experiment
python3 -m http.server 8000
```

Then open:

```bash
http://localhost:8000
```

---

## 📜 License

This project is open-source under the MIT License.

---

## 💡 Purpose

To make probability **visible, interactive, and intuitive** instead of abstract.

This project turns randomness into something you can *see, test, and understand*.

---

## 🤝 Contributing & Supporting the Project

The 50/50 Experiment is built as an open educational tool for exploring probability, randomness, and statistical behavior.

If you find it useful, there are several ways to support its continued development:

---

### 🔧 Contribute (Free)

- 🐛 Report bugs or unexpected behavior  
- 💡 Suggest new features or experiment ideas  
- 🔀 Submit pull requests to improve the simulator  
- 📢 Share the project with others interested in math, data science, or trading  

Even small improvements help make the tool better for everyone.

---

### ☕ Support Development (Optional)

This project is maintained independently and takes time to build, improve, and expand.

If you'd like to support ongoing development:

- ☕ Buy me a coffee: https://ko-fi.com/michaelsboost  
- 💙 Donate via Cash App: https://cash.me/$michaelsboost  

---

### 🎨 Other Ways to Support

If you want to support beyond donations:

- 👕 Grab merch: https://michaelsboost.com/gear  
- 🎨 Browse art prints: https://deviantart.com/michaelsboost/prints  
- 📚 Learn design: https://michaelsboost.com/graphicdesign  

---

### 🚀 Why Support Matters

Support helps keep this project:

- Free and open-source  
- Actively maintained  
- Continuously improved with new simulations and visualizations  

---

## 📧 Contact

For questions, feature requests, or collaborations:  
**Michael Schwartz** – https://michaelsboost.com/