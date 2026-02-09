const proxy = require('html2canvas-proxy');
const express = require('express');
 
const app = express();
app.use('/', proxy());
 
console.log("Html2Canvas Proxy Server running on port", process.env.PORT || 3000);
app.listen(process.env.PORT || 3000);