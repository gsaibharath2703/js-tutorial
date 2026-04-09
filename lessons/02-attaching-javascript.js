// Lesson 02: Attaching JavaScript
// Goal: Understand how JavaScript connects to an HTML page.
// Slide coverage: attaching JS, same folder vs parent folder examples.

// In a browser, JavaScript is usually attached with a <script> tag.
// Example:
// <script src="index.js"></script>

// If the JavaScript file is in the parent folder, the path can look like:
// <script src="../index.js"></script>

// External files are better than large inline scripts because they are easier to reuse and maintain.
console.log("JS file attached successfully");
// Expected output: JS file attached successfully

// Common mistake:
// A wrong file path means the browser never loads the script.

// Practice:
// 1. Write a sample script tag for a file named app.js.
// 2. Write another sample script tag for a parent folder path.

// Learn more on W3Schools:
// W3Schools Script Tag: https://www.w3schools.com/tags/tag_script.asp
