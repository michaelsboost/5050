import { terser } from 'rollup-plugin-terser';

export default {
  input: 'src/script.js', // entry point to your Javascript
  output: {
    file: 'dist/script.js',
    format: 'iife', // Immediately Invoked Function Expression, suitable for <script> tags
    name: 'the50/50experiment'
  },
  plugins: [
    
    
    terser() // minifies the JavaScript
  ]
};