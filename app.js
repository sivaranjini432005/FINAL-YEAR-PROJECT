// LearnHub - Comprehensive Learning Platform
// Main JavaScript file with all interactive features

// Global Variables
let currentUser = null;
let currentCourse = null;
let quizTimer = null;
let quizTimeLeft = 1200; // 20 minutes in seconds
let isQuizActive = false;
let currentQuizAnswers = {};
let achievements = [];
let courses = [];
let userProgress = {};

// User data structure for tracking progress
let userData = {
    enrolledCourses: [],
    completedCourses: [],
    certificates: [],
    achievements: [],
    studyTime: 0, // Total study time in minutes
    weeklyStudyTime: 0, // Weekly study time in minutes
    weeklyStartDate: null, // Start date of current week
    streak: 0,
    lastStudyDate: null,
    quizScores: {},
    courseProgress: {},
    activityLog: [] // Track recent activities
};

// Course Data
const courseData = {
    'html-fundamentals': {
        title: 'HTML Fundamentals',
        description: 'Master the foundation of web development with HTML. Learn semantic markup, forms, tables, and modern HTML5 features.',
        type: 'programming',
        difficulty: 'easy',
        duration: '5 weeks',
        rating: 4.8,
        weeks: [
            {
                title: 'Week 1: HTML Basics',
                topics: [
                    { title: 'Introduction to HTML', description: 'Learn what HTML is and how it works', content: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of web pages using markup. HTML elements are the building blocks of HTML pages and are represented by tags.' },
                    { title: 'HTML Document Structure', description: 'Understanding the basic structure of HTML documents', content: 'Every HTML document has a basic structure that includes the DOCTYPE declaration, html element, head section, and body section. The head contains metadata about the document, while the body contains the visible content.' },
                    { title: 'HTML Tags and Elements', description: 'Learn about HTML tags and how to use them', content: 'HTML tags are used to mark up the beginning and end of HTML elements. They are surrounded by angle brackets and usually come in pairs with opening and closing tags.' },
                    { title: 'Text Formatting', description: 'Format text with HTML tags', content: 'HTML provides various tags for text formatting including headings (h1-h6), paragraphs (p), bold (b, strong), italic (i, em), and many more.' },
                    { title: 'Lists and Links', description: 'Create lists and add links to your pages', content: 'HTML supports ordered lists (ol), unordered lists (ul), and definition lists (dl). Links are created using the anchor tag (a) with the href attribute.' }
                ]
            },
            {
                title: 'Week 2: HTML Forms',
                topics: [
                    { title: 'Form Elements', description: 'Learn about different form input types', content: 'HTML forms are used to collect user input. Common form elements include text inputs, radio buttons, checkboxes, select dropdowns, and textareas.' },
                    { title: 'Form Validation', description: 'Add basic validation to forms', content: 'HTML5 provides built-in form validation attributes like required, pattern, min, max, and more. These help ensure users enter valid data.' },
                    { title: 'Form Submission', description: 'Handle form data submission', content: 'Forms can be submitted using the GET or POST method. The action attribute specifies where to send the form data, and the method attribute specifies how to send it.' },
                    { title: 'Form Accessibility', description: 'Make forms accessible to all users', content: 'Proper labeling, fieldset grouping, and ARIA attributes help make forms accessible to users with disabilities.' },
                    { title: 'Advanced Form Features', description: 'Explore advanced form capabilities', content: 'HTML5 introduced new input types like email, url, date, color, and range, making forms more user-friendly and functional.' }
                ]
            },
            {
                title: 'Week 3: HTML Tables',
                topics: [
                    { title: 'Table Structure', description: 'Create basic HTML tables', content: 'HTML tables are created using table, tr (table row), td (table data), and th (table header) elements. They organize data into rows and columns.' },
                    { title: 'Table Styling', description: 'Style tables with CSS', content: 'Tables can be styled using CSS to improve their appearance. Common styling includes borders, spacing, colors, and responsive design.' },
                    { title: 'Table Accessibility', description: 'Make tables accessible', content: 'Use proper table headers, captions, and scope attributes to make tables accessible to screen readers and other assistive technologies.' },
                    { title: 'Complex Tables', description: 'Create complex table layouts', content: 'Advanced table features include colspan, rowspan, thead, tbody, tfoot elements for better structure and styling control.' },
                    { title: 'Responsive Tables', description: 'Make tables work on mobile devices', content: 'Responsive tables can be achieved using CSS techniques like horizontal scrolling, stacked layouts, or hidden columns on smaller screens.' }
                ]
            },
            {
                title: 'Week 4: HTML5 Semantic Elements',
                topics: [
                    { title: 'Semantic HTML5', description: 'Learn about semantic HTML5 elements', content: 'HTML5 introduced semantic elements like header, nav, main, article, section, aside, and footer that provide better structure and meaning to web pages.' },
                    { title: 'Document Outline', description: 'Understand document structure', content: 'Semantic elements help create a clear document outline that is better understood by browsers, search engines, and assistive technologies.' },
                    { title: 'Accessibility Benefits', description: 'Improve accessibility with semantic HTML', content: 'Semantic HTML provides better accessibility by giving screen readers more context about the content structure and purpose.' },
                    { title: 'SEO Benefits', description: 'Improve SEO with semantic markup', content: 'Search engines can better understand and index content when it uses proper semantic markup, potentially improving search rankings.' },
                    { title: 'Modern Web Development', description: 'Use semantic HTML in modern development', content: 'Semantic HTML is the foundation of modern web development and is essential for creating maintainable, accessible, and SEO-friendly websites.' }
                ]
            },
            {
                title: 'Week 5: HTML Best Practices',
                topics: [
                    { title: 'Code Organization', description: 'Organize HTML code effectively', content: 'Good HTML organization includes proper indentation, commenting, logical structure, and separation of concerns between HTML, CSS, and JavaScript.' },
                    { title: 'Performance Optimization', description: 'Optimize HTML for better performance', content: 'HTML optimization includes minimizing markup, using efficient selectors, reducing HTTP requests, and following web performance best practices.' },
                    { title: 'Cross-browser Compatibility', description: 'Ensure compatibility across browsers', content: 'Test HTML code across different browsers and devices to ensure consistent rendering and functionality for all users.' },
                    { title: 'HTML Validation', description: 'Validate HTML code', content: 'Use HTML validators to check for syntax errors, accessibility issues, and compliance with web standards.' },
                    { title: 'Future-proofing', description: 'Write HTML that stands the test of time', content: 'Use modern HTML5 features while maintaining backward compatibility and following web standards to ensure your code remains relevant.' }
                ]
            }
        ]
    },
    'javascript-mastery': {
        title: 'JavaScript Mastery',
        description: 'Become a JavaScript expert. Learn ES6+, async programming, DOM manipulation, and modern frameworks.',
        type: 'programming',
        difficulty: 'medium',
        duration: '8 weeks',
        rating: 4.9,
        weeks: [
            {
                title: 'Week 1: JavaScript Fundamentals',
                topics: [
                    { title: 'Variables and Data Types', description: 'Learn about JavaScript variables and data types', content: 'JavaScript has dynamic typing with primitive types (string, number, boolean, undefined, null, symbol) and reference types (objects, arrays, functions). Variables are declared using var, let, or const.' },
                    { title: 'Functions', description: 'Master JavaScript functions', content: 'Functions are first-class objects in JavaScript. You can declare them using function declarations, function expressions, arrow functions, and methods.' },
                    { title: 'Control Structures', description: 'Use if/else, loops, and switch statements', content: 'JavaScript provides various control structures including if/else statements, for loops, while loops, do-while loops, and switch statements for program flow control.' },
                    { title: 'Objects and Arrays', description: 'Work with objects and arrays', content: 'Objects are collections of key-value pairs, while arrays are ordered lists of values. Both are fundamental data structures in JavaScript.' },
                    { title: 'Scope and Hoisting', description: 'Understand JavaScript scope and hoisting', content: 'JavaScript has function scope and block scope (with let/const). Hoisting moves variable and function declarations to the top of their scope during compilation.' }
                ]
            },
            {
                title: 'Week 2: ES6+ Features',
                topics: [
                    { title: 'Arrow Functions', description: 'Use arrow functions for cleaner code', content: 'Arrow functions provide a more concise syntax for writing functions and have lexical this binding, making them useful for callbacks and array methods.' },
                    { title: 'Destructuring', description: 'Extract values from objects and arrays', content: 'Destructuring allows you to extract values from objects and arrays into distinct variables using a syntax that mirrors the structure of the data.' },
                    { title: 'Template Literals', description: 'Use template literals for string interpolation', content: 'Template literals use backticks and allow for multi-line strings, string interpolation with ${}, and tagged templates for advanced string processing.' },
                    { title: 'Classes and Modules', description: 'Organize code with classes and modules', content: 'ES6 introduced class syntax for object-oriented programming and import/export for module systems, making code more organized and reusable.' },
                    { title: 'Promises and Async/Await', description: 'Handle asynchronous operations', content: 'Promises represent eventual completion of asynchronous operations, while async/await provides a cleaner syntax for working with promises.' }
                ]
            },
            {
                title: 'Week 3: DOM Manipulation',
                topics: [
                    { title: 'DOM Basics', description: 'Understand the Document Object Model', content: 'The DOM is a tree-like representation of HTML documents. JavaScript can access and modify DOM elements to create interactive web pages.' },
                    { title: 'Element Selection', description: 'Select DOM elements', content: 'Use methods like getElementById, getElementsByClassName, querySelector, and querySelectorAll to select DOM elements for manipulation.' },
                    { title: 'Event Handling', description: 'Handle user interactions', content: 'Events are actions that happen in the browser. Use addEventListener to respond to user interactions like clicks, key presses, and form submissions.' },
                    { title: 'DOM Manipulation', description: 'Modify DOM elements', content: 'Change element content, attributes, styles, and structure using properties like innerHTML, textContent, setAttribute, and classList.' },
                    { title: 'Dynamic Content', description: 'Create and modify elements dynamically', content: 'Use createElement, appendChild, removeChild, and other methods to dynamically add, remove, and modify elements in the DOM.' }
                ]
            },
            {
                title: 'Week 4: Advanced JavaScript',
                topics: [
                    { title: 'Closures', description: 'Master JavaScript closures', content: 'Closures allow functions to access variables from their outer scope even after the outer function has returned, enabling powerful programming patterns.' },
                    { title: 'Prototypes and Inheritance', description: 'Understand JavaScript inheritance', content: 'JavaScript uses prototypal inheritance where objects inherit properties and methods from their prototype chain rather than classes.' },
                    { title: 'Higher-Order Functions', description: 'Use functions as first-class citizens', content: 'Higher-order functions are functions that take other functions as arguments or return functions, enabling functional programming patterns.' },
                    { title: 'Error Handling', description: 'Handle errors gracefully', content: 'Use try/catch blocks, throw statements, and proper error handling patterns to create robust applications that handle unexpected situations.' },
                    { title: 'Performance Optimization', description: 'Optimize JavaScript performance', content: 'Use techniques like debouncing, throttling, lazy loading, and efficient algorithms to improve JavaScript application performance.' }
                ]
            },
            {
                title: 'Week 5: Modern JavaScript',
                topics: [
                    { title: 'Async/Await Patterns', description: 'Master modern asynchronous programming', content: 'Async/await provides a cleaner way to handle promises and asynchronous operations, making code more readable and maintainable.' },
                    { title: 'Generators and Iterators', description: 'Use generators for advanced iteration', content: 'Generators are functions that can be paused and resumed, allowing for custom iteration patterns and lazy evaluation of sequences.' },
                    { title: 'Proxy and Reflect', description: 'Use advanced JavaScript features', content: 'Proxy objects allow you to intercept and customize operations on objects, while Reflect provides methods for object operations.' },
                    { title: 'Web APIs', description: 'Integrate with browser APIs', content: 'Learn to use browser APIs like Fetch, Web Storage, Geolocation, and Canvas for building interactive web applications.' },
                    { title: 'Testing and Debugging', description: 'Test and debug JavaScript code', content: 'Use debugging tools, testing frameworks, and best practices to ensure your JavaScript code is reliable and maintainable.' }
                ]
            },
            {
                title: 'Week 6: JavaScript Frameworks',
                topics: [
                    { title: 'Framework Overview', description: 'Understand modern JavaScript frameworks', content: 'Modern frameworks like React, Vue, and Angular provide structure and tools for building complex web applications efficiently.' },
                    { title: 'Component Architecture', description: 'Build reusable components', content: 'Component-based architecture allows you to build reusable, maintainable user interface elements that can be composed together.' },
                    { title: 'State Management', description: 'Manage application state', content: 'State management patterns like Redux, Vuex, and Context API help manage complex application state in a predictable way.' },
                    { title: 'Routing and Navigation', description: 'Handle client-side routing', content: 'Single-page applications use client-side routing to navigate between different views without full page reloads.' },
                    { title: 'Build Tools', description: 'Use modern build tools', content: 'Tools like Webpack, Vite, and Parcel help bundle, optimize, and transform your JavaScript code for production deployment.' }
                ]
            },
            {
                title: 'Week 7: Advanced Patterns',
                topics: [
                    { title: 'Design Patterns', description: 'Apply common design patterns', content: 'Learn about patterns like Module, Observer, Factory, and Singleton that help organize and structure JavaScript code effectively.' },
                    { title: 'Functional Programming', description: 'Use functional programming concepts', content: 'Apply concepts like pure functions, immutability, and higher-order functions to write more predictable and testable code.' },
                    { title: 'Memory Management', description: 'Optimize memory usage', content: 'Understand JavaScript memory management, garbage collection, and techniques to prevent memory leaks in applications.' },
                    { title: 'Security Best Practices', description: 'Write secure JavaScript code', content: 'Follow security best practices to prevent common vulnerabilities like XSS, CSRF, and injection attacks in JavaScript applications.' },
                    { title: 'Performance Monitoring', description: 'Monitor and optimize performance', content: 'Use tools and techniques to measure, monitor, and optimize JavaScript application performance in production.' }
                ]
            },
            {
                title: 'Week 8: Project Development',
                topics: [
                    { title: 'Project Planning', description: 'Plan a JavaScript project', content: 'Learn to plan, structure, and organize JavaScript projects from conception to deployment using modern development practices.' },
                    { title: 'Code Organization', description: 'Organize large JavaScript projects', content: 'Use modules, namespaces, and architectural patterns to organize large JavaScript codebases for maintainability and scalability.' },
                    { title: 'Testing Strategies', description: 'Test JavaScript applications', content: 'Implement comprehensive testing strategies including unit tests, integration tests, and end-to-end tests for JavaScript applications.' },
                    { title: 'Deployment and CI/CD', description: 'Deploy JavaScript applications', content: 'Learn to deploy JavaScript applications using modern deployment strategies, continuous integration, and continuous deployment practices.' },
                    { title: 'Maintenance and Updates', description: 'Maintain JavaScript applications', content: 'Develop strategies for maintaining, updating, and evolving JavaScript applications over time while keeping them secure and performant.' }
                ]
            }
        ]
    },
    'css-styling': {
        title: 'CSS Styling',
        description: 'Create beautiful, responsive websites with CSS. Learn flexbox, grid, animations, and modern CSS techniques.',
        type: 'programming',
        difficulty: 'easy',
        duration: '6 weeks',
        rating: 4.7,
        weeks: [
            {
                title: 'Week 1: CSS Fundamentals',
                topics: [
                    { title: 'Introduction to CSS', description: 'Learn what CSS is and how it works with HTML', content: 'CSS (Cascading Style Sheets) is a stylesheet language used to describe the presentation of HTML documents. It controls layout, colors, fonts, and visual effects.' },
                    { title: 'CSS Selectors', description: 'Master CSS selectors for targeting elements', content: 'CSS selectors are patterns used to select HTML elements for styling. They include element selectors, class selectors, ID selectors, and attribute selectors.' },
                    { title: 'CSS Properties', description: 'Learn essential CSS properties', content: 'CSS properties define the visual characteristics of elements, including color, font-size, margin, padding, border, and background properties.' },
                    { title: 'CSS Box Model', description: 'Understand the CSS box model', content: 'The CSS box model describes how elements are rendered, including content, padding, border, and margin areas.' },
                    { title: 'CSS Units', description: 'Learn about CSS measurement units', content: 'CSS supports various units including pixels (px), percentages (%), em, rem, viewport units (vw, vh), and more for responsive design.' }
                ]
            },
            {
                title: 'Week 2: Layout and Positioning',
                topics: [
                    { title: 'CSS Display Property', description: 'Control element display behavior', content: 'The display property controls how elements are rendered, including block, inline, inline-block, flex, grid, and none values.' },
                    { title: 'CSS Positioning', description: 'Position elements with CSS', content: 'CSS positioning includes static, relative, absolute, fixed, and sticky positioning methods for precise element placement.' },
                    { title: 'Float and Clear', description: 'Use float for layout', content: 'Float allows elements to be positioned to the left or right of their container, while clear prevents elements from floating next to floated elements.' },
                    { title: 'Z-Index', description: 'Control element stacking order', content: 'Z-index controls the stacking order of positioned elements, with higher values appearing above lower values.' },
                    { title: 'Overflow Property', description: 'Handle content overflow', content: 'The overflow property controls what happens when content overflows its container, with values like visible, hidden, scroll, and auto.' }
                ]
            },
            {
                title: 'Week 3: Flexbox Layout',
                topics: [
                    { title: 'Flexbox Basics', description: 'Introduction to CSS Flexbox', content: 'Flexbox is a one-dimensional layout method that allows flexible arrangement of items in a container with powerful alignment and distribution capabilities.' },
                    { title: 'Flex Container Properties', description: 'Control flex container behavior', content: 'Flex container properties include flex-direction, flex-wrap, justify-content, align-items, and align-content for controlling layout.' },
                    { title: 'Flex Item Properties', description: 'Control individual flex items', content: 'Flex item properties include flex-grow, flex-shrink, flex-basis, align-self, and order for controlling individual item behavior.' },
                    { title: 'Flexbox Alignment', description: 'Align items with flexbox', content: 'Flexbox provides powerful alignment capabilities with justify-content for main axis alignment and align-items for cross axis alignment.' },
                    { title: 'Responsive Flexbox', description: 'Create responsive layouts with flexbox', content: 'Flexbox excels at creating responsive layouts that adapt to different screen sizes and content requirements.' }
                ]
            },
            {
                title: 'Week 4: CSS Grid Layout',
                topics: [
                    { title: 'Grid Basics', description: 'Introduction to CSS Grid', content: 'CSS Grid is a two-dimensional layout system that allows you to create complex layouts with rows and columns.' },
                    { title: 'Grid Container Properties', description: 'Define grid structure', content: 'Grid container properties include grid-template-columns, grid-template-rows, grid-gap, and grid-template-areas for defining grid structure.' },
                    { title: 'Grid Item Properties', description: 'Position items in grid', content: 'Grid item properties include grid-column, grid-row, grid-area, and justify-self for positioning items within the grid.' },
                    { title: 'Grid Alignment', description: 'Align grid content', content: 'Grid provides alignment properties like justify-items, align-items, justify-content, and align-content for precise content alignment.' },
                    { title: 'Responsive Grid', description: 'Create responsive grid layouts', content: 'CSS Grid works excellently with media queries and responsive design principles to create adaptive layouts.' }
                ]
            },
            {
                title: 'Week 5: CSS Animations and Transitions',
                topics: [
                    { title: 'CSS Transitions', description: 'Add smooth transitions to elements', content: 'CSS transitions allow you to smoothly animate property changes over a specified duration with timing functions.' },
                    { title: 'CSS Animations', description: 'Create keyframe animations', content: 'CSS animations use keyframes to define complex animations with multiple steps and precise timing control.' },
                    { title: 'Transform Property', description: 'Transform elements with CSS', content: 'The transform property allows you to rotate, scale, translate, and skew elements in 2D and 3D space.' },
                    { title: 'Animation Performance', description: 'Optimize animations for performance', content: 'Learn best practices for creating smooth, performant animations using transform and opacity properties.' },
                    { title: 'Advanced Animations', description: 'Create complex animation sequences', content: 'Combine multiple animation techniques to create sophisticated visual effects and interactive experiences.' }
                ]
            },
            {
                title: 'Week 6: Responsive Design and Best Practices',
                topics: [
                    { title: 'Media Queries', description: 'Create responsive designs', content: 'Media queries allow you to apply different styles based on device characteristics like screen size, orientation, and resolution.' },
                    { title: 'Mobile-First Design', description: 'Design for mobile devices first', content: 'Mobile-first design starts with mobile styles and progressively enhances for larger screens using min-width media queries.' },
                    { title: 'CSS Best Practices', description: 'Write maintainable CSS code', content: 'Learn about CSS organization, naming conventions, specificity, and other best practices for maintainable stylesheets.' },
                    { title: 'CSS Preprocessors', description: 'Introduction to Sass/Less', content: 'CSS preprocessors like Sass and Less add features like variables, mixins, and functions to make CSS more powerful and maintainable.' },
                    { title: 'CSS Frameworks', description: 'Use CSS frameworks effectively', content: 'Learn about popular CSS frameworks like Bootstrap and Tailwind CSS and how to customize them for your projects.' }
                ]
            }
        ]
    },
    'python-programming': {
        title: 'Python Programming',
        description: 'Learn Python from basics to advanced. Data structures, algorithms, web development, and machine learning.',
        type: 'programming',
        difficulty: 'medium',
        duration: '10 weeks',
        rating: 4.8,
        weeks: [
            {
                title: 'Week 1: Python Fundamentals',
                topics: [
                    { title: 'Introduction to Python', description: 'Learn what Python is and how to set it up', content: 'Python is a high-level, interpreted programming language known for its simplicity and readability. It\'s widely used in web development, data science, and automation.' },
                    { title: 'Variables and Data Types', description: 'Understand Python variables and data types', content: 'Python has dynamic typing and supports various data types including strings, integers, floats, booleans, lists, tuples, dictionaries, and sets.' },
                    { title: 'Basic Operations', description: 'Learn arithmetic and string operations', content: 'Python supports all basic arithmetic operations and has powerful string manipulation capabilities with methods like split(), join(), and formatting.' },
                    { title: 'Input and Output', description: 'Handle user input and display output', content: 'Learn to use input() for user input, print() for output, and file operations for reading and writing data.' },
                    { title: 'Comments and Documentation', description: 'Write clear, documented code', content: 'Python supports single-line comments with # and multi-line comments with triple quotes. Learn about docstrings for function documentation.' }
                ]
            },
            {
                title: 'Week 2: Control Structures',
                topics: [
                    { title: 'Conditional Statements', description: 'Use if, elif, and else statements', content: 'Conditional statements allow your program to make decisions based on different conditions using if, elif, and else keywords.' },
                    { title: 'Loops - For and While', description: 'Master Python loops', content: 'For loops iterate over sequences, while while loops repeat as long as a condition is true. Learn about loop control with break and continue.' },
                    { title: 'Range Function', description: 'Generate number sequences', content: 'The range() function generates sequences of numbers, commonly used with for loops for iteration.' },
                    { title: 'Nested Loops', description: 'Use loops within loops', content: 'Nested loops allow you to create complex iteration patterns, useful for working with multi-dimensional data structures.' },
                    { title: 'List Comprehensions', description: 'Create lists efficiently', content: 'List comprehensions provide a concise way to create lists based on existing lists or other iterables.' }
                ]
            },
            {
                title: 'Week 3: Functions and Modules',
                topics: [
                    { title: 'Function Definition', description: 'Create reusable code with functions', content: 'Functions allow you to group code into reusable blocks. Learn about function definition, parameters, and return values.' },
                    { title: 'Function Parameters', description: 'Pass data to functions', content: 'Learn about positional arguments, keyword arguments, default parameters, and variable-length arguments (*args, **kwargs).' },
                    { title: 'Scope and Namespaces', description: 'Understand variable scope', content: 'Learn about local and global scope, how Python resolves variable names, and the LEGB rule (Local, Enclosing, Global, Built-in).' },
                    { title: 'Lambda Functions', description: 'Create anonymous functions', content: 'Lambda functions are small, anonymous functions defined with the lambda keyword, useful for simple operations.' },
                    { title: 'Modules and Packages', description: 'Organize code with modules', content: 'Modules allow you to organize code into separate files. Learn about importing modules and creating packages.' }
                ]
            },
            {
                title: 'Week 4: Data Structures',
                topics: [
                    { title: 'Lists and List Methods', description: 'Work with Python lists', content: 'Lists are ordered, mutable collections. Learn about list methods like append(), extend(), insert(), remove(), and list slicing.' },
                    { title: 'Tuples and Sets', description: 'Use immutable collections', content: 'Tuples are immutable sequences, while sets are unordered collections of unique elements. Learn when and how to use each.' },
                    { title: 'Dictionaries', description: 'Store key-value pairs', content: 'Dictionaries are unordered collections of key-value pairs. Learn about dictionary methods and common operations.' },
                    { title: 'String Manipulation', description: 'Advanced string operations', content: 'Master string methods for searching, replacing, formatting, and manipulating text data effectively.' },
                    { title: 'Data Structure Comparison', description: 'Choose the right data structure', content: 'Learn when to use lists, tuples, sets, and dictionaries based on your specific needs and performance considerations.' }
                ]
            },
            {
                title: 'Week 5: Object-Oriented Programming',
                topics: [
                    { title: 'Classes and Objects', description: 'Introduction to OOP in Python', content: 'Learn about classes as blueprints for objects and how to create instances with attributes and methods.' },
                    { title: 'Inheritance', description: 'Create class hierarchies', content: 'Inheritance allows classes to inherit attributes and methods from parent classes, promoting code reuse and organization.' },
                    { title: 'Encapsulation', description: 'Control access to class members', content: 'Learn about private and protected attributes, and how to use properties and methods to control access to class data.' },
                    { title: 'Polymorphism', description: 'Use objects interchangeably', content: 'Polymorphism allows objects of different classes to be used interchangeably through a common interface.' },
                    { title: 'Special Methods', description: 'Override built-in behavior', content: 'Learn about special methods (dunder methods) like __init__, __str__, __len__, and __add__ for customizing object behavior.' }
                ]
            },
            {
                title: 'Week 6: File Handling and Exception Handling',
                topics: [
                    { title: 'File Operations', description: 'Read and write files', content: 'Learn to open, read, write, and close files using Python\'s built-in file handling capabilities.' },
                    { title: 'Exception Handling', description: 'Handle errors gracefully', content: 'Use try, except, else, and finally blocks to handle exceptions and prevent program crashes.' },
                    { title: 'Custom Exceptions', description: 'Create your own exceptions', content: 'Learn to define custom exception classes for specific error conditions in your applications.' },
                    { title: 'File Formats', description: 'Work with different file formats', content: 'Learn to work with CSV, JSON, and other common file formats using Python libraries.' },
                    { title: 'Context Managers', description: 'Use with statements', content: 'Context managers ensure proper resource management using the with statement and the contextlib module.' }
                ]
            },
            {
                title: 'Week 7: Advanced Python Features',
                topics: [
                    { title: 'Decorators', description: 'Modify function behavior', content: 'Decorators are functions that modify the behavior of other functions, useful for logging, timing, and authentication.' },
                    { title: 'Generators', description: 'Create memory-efficient iterators', content: 'Generators allow you to create iterators without storing all values in memory, using the yield keyword.' },
                    { title: 'Iterators and Iterables', description: 'Understand Python iteration', content: 'Learn about the iterator protocol and how Python\'s for loops work with iterable objects.' },
                    { title: 'Regular Expressions', description: 'Pattern matching with regex', content: 'Use the re module to search, match, and manipulate text using regular expression patterns.' },
                    { title: 'Working with Dates and Time', description: 'Handle temporal data', content: 'Learn to work with dates and times using the datetime module and related libraries.' }
                ]
            },
            {
                title: 'Week 8: Web Development with Python',
                topics: [
                    { title: 'Introduction to Flask', description: 'Build web applications with Flask', content: 'Flask is a lightweight web framework for Python. Learn to create routes, handle requests, and render templates.' },
                    { title: 'Flask Templates', description: 'Create dynamic web pages', content: 'Use Jinja2 templating engine to create dynamic HTML pages with Flask applications.' },
                    { title: 'Flask Forms', description: 'Handle form data', content: 'Learn to process form data, validate input, and handle GET and POST requests in Flask.' },
                    { title: 'Database Integration', description: 'Connect to databases', content: 'Learn to integrate databases with Flask applications using SQLAlchemy or other ORM libraries.' },
                    { title: 'Flask Deployment', description: 'Deploy Flask applications', content: 'Learn about deploying Flask applications to production servers and cloud platforms.' }
                ]
            },
            {
                title: 'Week 9: Data Science and Analysis',
                topics: [
                    { title: 'NumPy Basics', description: 'Work with numerical data', content: 'NumPy provides powerful tools for working with arrays and numerical computations in Python.' },
                    { title: 'Pandas DataFrames', description: 'Analyze structured data', content: 'Pandas provides DataFrames for data manipulation and analysis, similar to spreadsheets but much more powerful.' },
                    { title: 'Data Visualization', description: 'Create charts and graphs', content: 'Use Matplotlib and Seaborn to create various types of charts and visualizations from your data.' },
                    { title: 'Data Cleaning', description: 'Prepare data for analysis', content: 'Learn techniques for cleaning, transforming, and preparing data for analysis and machine learning.' },
                    { title: 'Statistical Analysis', description: 'Perform statistical operations', content: 'Use Python libraries to perform statistical analysis, hypothesis testing, and data exploration.' }
                ]
            },
            {
                title: 'Week 10: Machine Learning Introduction',
                topics: [
                    { title: 'Machine Learning Concepts', description: 'Understand ML fundamentals', content: 'Learn about supervised and unsupervised learning, training data, and model evaluation concepts.' },
                    { title: 'Scikit-learn Basics', description: 'Use Python ML library', content: 'Scikit-learn is a popular machine learning library. Learn to use it for classification, regression, and clustering.' },
                    { title: 'Model Training and Evaluation', description: 'Train and test ML models', content: 'Learn to split data, train models, make predictions, and evaluate model performance using various metrics.' },
                    { title: 'Feature Engineering', description: 'Prepare features for ML', content: 'Learn to select, transform, and create features that improve machine learning model performance.' },
                    { title: 'Real-world ML Project', description: 'Complete an ML project', content: 'Apply all learned concepts to build a complete machine learning project from data collection to model deployment.' }
                ]
            }
        ]
    },
    'java-development': {
        title: 'Java Development',
        description: 'Master Java programming and enterprise development. OOP, Spring framework, and microservices architecture.',
        type: 'programming',
        difficulty: 'hard',
        duration: '12 weeks',
        rating: 4.6,
        weeks: [
            {
                title: 'Week 1: Java Fundamentals',
                topics: [
                    { title: 'Introduction to Java', description: 'Learn Java basics and setup', content: 'Java is a high-level, object-oriented programming language known for its portability and security features.' },
                    { title: 'Variables and Data Types', description: 'Understand Java data types', content: 'Java has primitive types (int, double, boolean, char) and reference types (String, arrays, objects).' },
                    { title: 'Operators and Expressions', description: 'Use Java operators', content: 'Learn arithmetic, relational, logical, and assignment operators in Java.' },
                    { title: 'Control Structures', description: 'Use if-else and loops', content: 'Master conditional statements and loop structures including for, while, and do-while loops.' },
                    { title: 'Arrays', description: 'Work with arrays in Java', content: 'Learn to declare, initialize, and manipulate arrays in Java programming.' }
                ]
            },
            {
                title: 'Week 2: Object-Oriented Programming',
                topics: [
                    { title: 'Classes and Objects', description: 'Create classes and objects', content: 'Learn to define classes, create objects, and use constructors in Java.' },
                    { title: 'Inheritance', description: 'Implement inheritance', content: 'Understand how classes can inherit from other classes using the extends keyword.' },
                    { title: 'Polymorphism', description: 'Use polymorphism in Java', content: 'Learn about method overriding and dynamic method dispatch in Java.' },
                    { title: 'Encapsulation', description: 'Control access with encapsulation', content: 'Use access modifiers (private, protected, public) to control access to class members.' },
                    { title: 'Abstraction', description: 'Create abstract classes and interfaces', content: 'Learn about abstract classes and interfaces for creating flexible, maintainable code.' }
                ]
            },
            {
                title: 'Week 3: Advanced OOP Concepts',
                topics: [
                    { title: 'Interfaces', description: 'Define and implement interfaces', content: 'Interfaces define contracts that classes must implement, promoting loose coupling.' },
                    { title: 'Abstract Classes', description: 'Use abstract classes', content: 'Abstract classes provide a base for other classes and can contain both abstract and concrete methods.' },
                    { title: 'Exception Handling', description: 'Handle exceptions in Java', content: 'Learn to use try-catch blocks, throw exceptions, and create custom exception classes.' },
                    { title: 'Generics', description: 'Use generic programming', content: 'Generics allow you to create type-safe collections and methods that work with different types.' },
                    { title: 'Collections Framework', description: 'Work with Java collections', content: 'Learn about List, Set, Map interfaces and their implementations like ArrayList, HashSet, HashMap.' }
                ]
            },
            {
                title: 'Week 4: Java I/O and File Handling',
                topics: [
                    { title: 'File I/O Basics', description: 'Read and write files', content: 'Learn to use FileInputStream, FileOutputStream, BufferedReader, and BufferedWriter for file operations.' },
                    { title: 'Streams and Readers', description: 'Use Java streams', content: 'Understand the difference between byte streams and character streams in Java I/O.' },
                    { title: 'Serialization', description: 'Serialize and deserialize objects', content: 'Learn to convert objects to byte streams and back using Java serialization.' },
                    { title: 'NIO Package', description: 'Use New I/O features', content: 'Explore the java.nio package for high-performance I/O operations.' },
                    { title: 'Working with Directories', description: 'Handle directories and files', content: 'Learn to create, delete, and navigate directories using Java File API.' }
                ]
            },
            {
                title: 'Week 5: Multithreading and Concurrency',
                topics: [
                    { title: 'Thread Basics', description: 'Create and manage threads', content: 'Learn to create threads by extending Thread class or implementing Runnable interface.' },
                    { title: 'Synchronization', description: 'Synchronize thread access', content: 'Use synchronized methods and blocks to prevent race conditions in multithreaded programs.' },
                    { title: 'Thread Communication', description: 'Communicate between threads', content: 'Learn about wait(), notify(), and notifyAll() methods for thread communication.' },
                    { title: 'Concurrent Collections', description: 'Use thread-safe collections', content: 'Explore concurrent collections like ConcurrentHashMap and CopyOnWriteArrayList.' },
                    { title: 'Executor Framework', description: 'Use ExecutorService', content: 'Learn to use ExecutorService and related classes for managing thread pools.' }
                ]
            },
            {
                title: 'Week 6: Database Connectivity',
                topics: [
                    { title: 'JDBC Basics', description: 'Connect to databases with JDBC', content: 'Learn to use JDBC (Java Database Connectivity) to connect to and interact with databases.' },
                    { title: 'SQL Operations', description: 'Perform CRUD operations', content: 'Execute SQL statements for Create, Read, Update, and Delete operations using JDBC.' },
                    { title: 'Prepared Statements', description: 'Use prepared statements', content: 'Learn to use PreparedStatement for secure and efficient database operations.' },
                    { title: 'Connection Pooling', description: 'Manage database connections', content: 'Implement connection pooling for better performance and resource management.' },
                    { title: 'Transaction Management', description: 'Handle database transactions', content: 'Learn to manage database transactions and handle rollbacks in Java applications.' }
                ]
            },
            {
                title: 'Week 7: Spring Framework Introduction',
                topics: [
                    { title: 'Spring Core', description: 'Introduction to Spring framework', content: 'Learn about Spring IoC container, dependency injection, and Spring configuration.' },
                    { title: 'Spring Beans', description: 'Configure and manage beans', content: 'Understand Spring bean lifecycle, scopes, and configuration using XML and annotations.' },
                    { title: 'Dependency Injection', description: 'Implement dependency injection', content: 'Learn about constructor injection, setter injection, and field injection in Spring.' },
                    { title: 'Spring Annotations', description: 'Use Spring annotations', content: 'Master Spring annotations like @Component, @Service, @Repository, and @Autowired.' },
                    { title: 'Spring Configuration', description: 'Configure Spring applications', content: 'Learn about different ways to configure Spring applications including Java configuration.' }
                ]
            },
            {
                title: 'Week 8: Spring Boot',
                topics: [
                    { title: 'Spring Boot Basics', description: 'Introduction to Spring Boot', content: 'Spring Boot simplifies Spring application development with auto-configuration and starter dependencies.' },
                    { title: 'Spring Boot Starters', description: 'Use Spring Boot starters', content: 'Learn about Spring Boot starter dependencies for web, data, security, and other modules.' },
                    { title: 'Auto-configuration', description: 'Understand auto-configuration', content: 'Learn how Spring Boot automatically configures your application based on dependencies.' },
                    { title: 'Spring Boot Actuator', description: 'Monitor Spring Boot applications', content: 'Use Spring Boot Actuator for application monitoring, health checks, and metrics.' },
                    { title: 'Spring Boot Profiles', description: 'Use profiles for different environments', content: 'Configure different profiles for development, testing, and production environments.' }
                ]
            },
            {
                title: 'Week 9: Spring Web Development',
                topics: [
                    { title: 'Spring MVC', description: 'Build web applications with Spring MVC', content: 'Learn to create web applications using Spring MVC framework with controllers and views.' },
                    { title: 'RESTful Web Services', description: 'Create REST APIs', content: 'Build RESTful web services using Spring MVC with @RestController and @RequestMapping.' },
                    { title: 'Spring Security', description: 'Secure Spring applications', content: 'Implement authentication and authorization using Spring Security framework.' },
                    { title: 'Spring Data JPA', description: 'Use Spring Data JPA', content: 'Learn to use Spring Data JPA for database operations with minimal boilerplate code.' },
                    { title: 'Spring Testing', description: 'Test Spring applications', content: 'Write unit and integration tests for Spring applications using Spring Test framework.' }
                ]
            },
            {
                title: 'Week 10: Microservices Architecture',
                topics: [
                    { title: 'Microservices Concepts', description: 'Understand microservices architecture', content: 'Learn about microservices principles, benefits, and challenges compared to monolithic architecture.' },
                    { title: 'Spring Cloud', description: 'Use Spring Cloud for microservices', content: 'Explore Spring Cloud components for building microservices applications.' },
                    { title: 'Service Discovery', description: 'Implement service discovery', content: 'Use Eureka or Consul for service discovery in microservices architecture.' },
                    { title: 'API Gateway', description: 'Implement API gateway', content: 'Use Spring Cloud Gateway or Zuul for routing and load balancing in microservices.' },
                    { title: 'Distributed Configuration', description: 'Manage configuration centrally', content: 'Use Spring Cloud Config for centralized configuration management across microservices.' }
                ]
            },
            {
                title: 'Week 11: Advanced Spring Features',
                topics: [
                    { title: 'Spring AOP', description: 'Use aspect-oriented programming', content: 'Learn to use Spring AOP for cross-cutting concerns like logging, security, and transactions.' },
                    { title: 'Spring Integration', description: 'Integrate with external systems', content: 'Use Spring Integration for enterprise integration patterns and message-driven architectures.' },
                    { title: 'Spring Batch', description: 'Process large datasets', content: 'Learn to use Spring Batch for processing large volumes of data in batch jobs.' },
                    { title: 'Spring WebFlux', description: 'Build reactive applications', content: 'Explore Spring WebFlux for building reactive, non-blocking web applications.' },
                    { title: 'Spring Cloud Stream', description: 'Build event-driven applications', content: 'Use Spring Cloud Stream for building event-driven microservices with message brokers.' }
                ]
            },
            {
                title: 'Week 12: Deployment and DevOps',
                topics: [
                    { title: 'Application Packaging', description: 'Package Spring Boot applications', content: 'Learn to create executable JAR files and WAR files for Spring Boot applications.' },
                    { title: 'Docker Integration', description: 'Containerize Spring applications', content: 'Create Docker containers for Spring Boot applications and use Docker Compose.' },
                    { title: 'CI/CD Pipeline', description: 'Set up continuous integration', content: 'Learn to set up CI/CD pipelines using Jenkins, GitLab CI, or GitHub Actions for Spring applications.' },
                    { title: 'Cloud Deployment', description: 'Deploy to cloud platforms', content: 'Deploy Spring Boot applications to cloud platforms like AWS, Azure, or Google Cloud.' },
                    { title: 'Monitoring and Logging', description: 'Monitor production applications', content: 'Implement application monitoring, logging, and alerting for production Spring applications.' }
                ]
            }
        ]
    },
    'cpp-programming': {
        title: 'C++ Programming',
        description: 'Learn C++ for system programming and game development. Memory management, STL, and performance optimization.',
        type: 'programming',
        difficulty: 'hard',
        duration: '10 weeks',
        rating: 4.7,
        weeks: [
            {
                title: 'Week 1: C++ Fundamentals',
                topics: [
                    { title: 'Introduction to C++', description: 'Learn C++ basics and setup', content: 'C++ is a powerful, general-purpose programming language that supports both procedural and object-oriented programming.' },
                    { title: 'Variables and Data Types', description: 'Understand C++ data types', content: 'Learn about fundamental data types including int, float, double, char, bool, and user-defined types.' },
                    { title: 'Operators and Expressions', description: 'Use C++ operators', content: 'Master arithmetic, relational, logical, bitwise, and assignment operators in C++.' },
                    { title: 'Control Structures', description: 'Use if-else and loops', content: 'Learn conditional statements and loop structures including for, while, and do-while loops.' },
                    { title: 'Functions', description: 'Create and use functions', content: 'Learn to define functions, pass parameters, and return values in C++.' }
                ]
            },
            {
                title: 'Week 2: Pointers and References',
                topics: [
                    { title: 'Pointer Basics', description: 'Understand pointers in C++', content: 'Pointers store memory addresses and allow direct memory manipulation in C++.' },
                    { title: 'Pointer Arithmetic', description: 'Perform arithmetic with pointers', content: 'Learn to increment, decrement, and perform arithmetic operations with pointers.' },
                    { title: 'Dynamic Memory Allocation', description: 'Allocate memory dynamically', content: 'Use new and delete operators to allocate and deallocate memory dynamically.' },
                    { title: 'References', description: 'Use references in C++', content: 'References provide an alias for variables and are often used for function parameters.' },
                    { title: 'Smart Pointers', description: 'Use modern C++ smart pointers', content: 'Learn about unique_ptr, shared_ptr, and weak_ptr for automatic memory management.' }
                ]
            },
            {
                title: 'Week 3: Object-Oriented Programming',
                topics: [
                    { title: 'Classes and Objects', description: 'Create classes and objects', content: 'Learn to define classes, create objects, and use constructors and destructors.' },
                    { title: 'Inheritance', description: 'Implement inheritance', content: 'Understand how classes can inherit from other classes using public, private, and protected inheritance.' },
                    { title: 'Polymorphism', description: 'Use polymorphism in C++', content: 'Learn about virtual functions, function overriding, and dynamic binding.' },
                    { title: 'Encapsulation', description: 'Control access with encapsulation', content: 'Use access specifiers (private, protected, public) to control access to class members.' },
                    { title: 'Abstract Classes', description: 'Create abstract classes', content: 'Learn about pure virtual functions and abstract base classes in C++.' }
                ]
            },
            {
                title: 'Week 4: Advanced OOP Concepts',
                topics: [
                    { title: 'Operator Overloading', description: 'Overload operators for classes', content: 'Learn to define custom behavior for operators when used with user-defined types.' },
                    { title: 'Friend Functions', description: 'Use friend functions and classes', content: 'Friend functions and classes can access private and protected members of other classes.' },
                    { title: 'Static Members', description: 'Use static class members', content: 'Static members belong to the class rather than instances and are shared among all objects.' },
                    { title: 'Templates', description: 'Use function and class templates', content: 'Templates allow you to write generic code that works with different data types.' },
                    { title: 'Exception Handling', description: 'Handle exceptions in C++', content: 'Use try, catch, and throw statements to handle exceptions gracefully.' }
                ]
            },
            {
                title: 'Week 5: Standard Template Library (STL)',
                topics: [
                    { title: 'STL Containers', description: 'Use STL container classes', content: 'Learn about vector, list, deque, set, map, and other STL container classes.' },
                    { title: 'STL Iterators', description: 'Use iterators with STL', content: 'Iterators provide a way to access elements in containers without knowing their internal structure.' },
                    { title: 'STL Algorithms', description: 'Use STL algorithm functions', content: 'Learn about sorting, searching, and other algorithms provided by the STL.' },
                    { title: 'STL Function Objects', description: 'Use functors and lambda expressions', content: 'Learn about function objects, predicates, and lambda expressions in C++.' },
                    { title: 'STL Best Practices', description: 'Use STL effectively', content: 'Learn best practices for using STL containers and algorithms efficiently.' }
                ]
            },
            {
                title: 'Week 6: File I/O and Streams',
                topics: [
                    { title: 'File Streams', description: 'Read and write files', content: 'Use ifstream, ofstream, and fstream for file input and output operations.' },
                    { title: 'String Streams', description: 'Use string streams', content: 'Learn about istringstream, ostringstream, and stringstream for string manipulation.' },
                    { title: 'Stream Manipulators', description: 'Format output with manipulators', content: 'Use stream manipulators to control formatting of output data.' },
                    { title: 'Binary File Operations', description: 'Work with binary files', content: 'Learn to read and write binary data to and from files.' },
                    { title: 'Error Handling in I/O', description: 'Handle I/O errors', content: 'Learn to check for and handle errors that occur during file operations.' }
                ]
            },
            {
                title: 'Week 7: Advanced C++ Features',
                topics: [
                    { title: 'Move Semantics', description: 'Use move semantics', content: 'Learn about rvalue references, move constructors, and move assignment operators.' },
                    { title: 'Lambda Expressions', description: 'Use lambda functions', content: 'Lambda expressions allow you to define anonymous functions inline.' },
                    { title: 'Auto Keyword', description: 'Use automatic type deduction', content: 'The auto keyword allows the compiler to deduce the type of a variable.' },
                    { title: 'Range-based For Loops', description: 'Use modern for loops', content: 'Range-based for loops provide a cleaner way to iterate over containers.' },
                    { title: 'C++11/14/17 Features', description: 'Explore modern C++ features', content: 'Learn about new features introduced in C++11, C++14, and C++17 standards.' }
                ]
            },
            {
                title: 'Week 8: Memory Management and Performance',
                topics: [
                    { title: 'Memory Layout', description: 'Understand memory organization', content: 'Learn about stack, heap, and static memory areas in C++ programs.' },
                    { title: 'Memory Leaks', description: 'Prevent memory leaks', content: 'Learn to identify and prevent memory leaks in C++ programs.' },
                    { title: 'Performance Optimization', description: 'Optimize C++ code', content: 'Learn techniques for optimizing C++ code for better performance.' },
                    { title: 'Profiling Tools', description: 'Use profiling tools', content: 'Learn to use tools like Valgrind and gprof to profile C++ applications.' },
                    { title: 'Compiler Optimizations', description: 'Use compiler optimization flags', content: 'Understand compiler optimization flags and their effects on code performance.' }
                ]
            },
            {
                title: 'Week 9: System Programming',
                topics: [
                    { title: 'System Calls', description: 'Use system calls in C++', content: 'Learn to make system calls for file operations, process management, and other system functions.' },
                    { title: 'Process Management', description: 'Create and manage processes', content: 'Learn to create child processes and manage process execution.' },
                    { title: 'Thread Programming', description: 'Use threads in C++', content: 'Learn about std::thread and synchronization primitives for multithreaded programming.' },
                    { title: 'Network Programming', description: 'Network programming basics', content: 'Learn socket programming for network communication in C++.' },
                    { title: 'Signal Handling', description: 'Handle system signals', content: 'Learn to handle system signals and implement signal handlers in C++.' }
                ]
            },
            {
                title: 'Week 10: Game Development and Graphics',
                topics: [
                    { title: 'Game Development Basics', description: 'Introduction to game programming', content: 'Learn fundamental concepts of game development including game loops and event handling.' },
                    { title: 'Graphics Programming', description: 'Basic graphics programming', content: 'Learn about coordinate systems, drawing primitives, and basic graphics operations.' },
                    { title: 'Game Physics', description: 'Implement basic physics', content: 'Learn to implement basic physics simulation including collision detection and response.' },
                    { title: 'Game State Management', description: 'Manage game states', content: 'Learn to implement state machines for managing different game states.' },
                    { title: 'Performance in Games', description: 'Optimize game performance', content: 'Learn techniques for optimizing game performance including efficient rendering and memory management.' }
                ]
            }
        ]
    },
    'react-development': {
        title: 'React Development',
        description: 'Build modern web applications with React. Hooks, state management, routing, and testing.',
        type: 'programming',
        difficulty: 'medium',
        duration: '8 weeks',
        rating: 4.8,
        weeks: [
            {
                title: 'Week 1: React Fundamentals',
                topics: [
                    { title: 'What is React?', description: 'Introduction to React library', content: 'React is a JavaScript library for building user interfaces, particularly web applications with component-based architecture.' },
                    { title: 'Setting up React', description: 'Create React applications', content: 'Learn to set up React development environment using Create React App and other tools.' },
                    { title: 'JSX Syntax', description: 'Understanding JSX', content: 'JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files.' },
                    { title: 'Components', description: 'Create React components', content: 'Components are the building blocks of React applications. Learn to create functional and class components.' },
                    { title: 'Props', description: 'Pass data with props', content: 'Props allow you to pass data from parent components to child components in React.' }
                ]
            },
            {
                title: 'Week 2: State and Lifecycle',
                topics: [
                    { title: 'State in React', description: 'Manage component state', content: 'State allows components to manage and update their own data over time.' },
                    { title: 'useState Hook', description: 'Use the useState hook', content: 'The useState hook allows functional components to manage state without using class components.' },
                    { title: 'Component Lifecycle', description: 'Understand component lifecycle', content: 'Learn about component mounting, updating, and unmounting phases in React.' },
                    { title: 'useEffect Hook', description: 'Use the useEffect hook', content: 'The useEffect hook allows you to perform side effects in functional components.' },
                    { title: 'Event Handling', description: 'Handle user events', content: 'Learn to handle user interactions like clicks, form submissions, and keyboard events in React.' }
                ]
            },
            {
                title: 'Week 3: Advanced Hooks',
                topics: [
                    { title: 'useContext Hook', description: 'Use React Context', content: 'The useContext hook allows you to consume context values without using Context.Consumer.' },
                    { title: 'useReducer Hook', description: 'Manage complex state', content: 'useReducer is useful for managing complex state logic with multiple sub-values.' },
                    { title: 'useMemo Hook', description: 'Optimize performance with useMemo', content: 'useMemo returns a memoized value that only changes when dependencies change.' },
                    { title: 'useCallback Hook', description: 'Optimize functions with useCallback', content: 'useCallback returns a memoized callback function that only changes when dependencies change.' },
                    { title: 'Custom Hooks', description: 'Create custom hooks', content: 'Learn to create your own custom hooks to share stateful logic between components.' }
                ]
            },
            {
                title: 'Week 4: Forms and Controlled Components',
                topics: [
                    { title: 'Controlled Components', description: 'Create controlled form inputs', content: 'Controlled components have their value controlled by React state rather than DOM state.' },
                    { title: 'Form Validation', description: 'Validate form inputs', content: 'Learn to implement client-side validation for form inputs in React applications.' },
                    { title: 'Form Libraries', description: 'Use form libraries', content: 'Explore libraries like Formik and React Hook Form for advanced form handling.' },
                    { title: 'File Uploads', description: 'Handle file uploads', content: 'Learn to implement file upload functionality in React applications.' },
                    { title: 'Form Best Practices', description: 'Form handling best practices', content: 'Learn best practices for creating accessible and user-friendly forms in React.' }
                ]
            },
            {
                title: 'Week 5: State Management',
                topics: [
                    { title: 'Lifting State Up', description: 'Share state between components', content: 'Learn to move state up to common parent components to share data between siblings.' },
                    { title: 'Context API', description: 'Use React Context for state', content: 'React Context provides a way to pass data through the component tree without prop drilling.' },
                    { title: 'Redux Basics', description: 'Introduction to Redux', content: 'Redux is a predictable state container for JavaScript applications.' },
                    { title: 'Redux Toolkit', description: 'Use Redux Toolkit', content: 'Redux Toolkit simplifies Redux usage with less boilerplate code and better developer experience.' },
                    { title: 'State Management Patterns', description: 'Choose the right state management', content: 'Learn when to use local state, Context, or Redux based on your application needs.' }
                ]
            },
            {
                title: 'Week 6: Routing and Navigation',
                topics: [
                    { title: 'React Router', description: 'Add routing to React apps', content: 'React Router enables client-side routing in React applications.' },
                    { title: 'Route Configuration', description: 'Configure routes', content: 'Learn to set up routes, nested routes, and route parameters in React Router.' },
                    { title: 'Navigation Components', description: 'Create navigation components', content: 'Build navigation bars, menus, and breadcrumbs using React Router components.' },
                    { title: 'Programmatic Navigation', description: 'Navigate programmatically', content: 'Learn to navigate between routes programmatically using React Router hooks.' },
                    { title: 'Route Guards', description: 'Protect routes', content: 'Implement authentication guards and route protection in React applications.' }
                ]
            },
            {
                title: 'Week 7: Testing React Applications',
                topics: [
                    { title: 'Testing Fundamentals', description: 'Introduction to React testing', content: 'Learn about testing strategies and tools for React applications.' },
                    { title: 'Jest Testing', description: 'Use Jest for testing', content: 'Jest is a JavaScript testing framework commonly used with React applications.' },
                    { title: 'React Testing Library', description: 'Test React components', content: 'React Testing Library provides utilities for testing React components in a user-centric way.' },
                    { title: 'Component Testing', description: 'Test individual components', content: 'Learn to write unit tests for React components including props, state, and user interactions.' },
                    { title: 'Integration Testing', description: 'Test component integration', content: 'Learn to write integration tests that test how components work together.' }
                ]
            },
            {
                title: 'Week 8: Advanced React Patterns',
                topics: [
                    { title: 'Higher-Order Components', description: 'Use HOCs for code reuse', content: 'Higher-order components are functions that take a component and return a new component.' },
                    { title: 'Render Props', description: 'Use render prop pattern', content: 'Render props is a technique for sharing code between components using a prop whose value is a function.' },
                    { title: 'Compound Components', description: 'Create compound components', content: 'Compound components allow you to create components that work together as a cohesive unit.' },
                    { title: 'Performance Optimization', description: 'Optimize React performance', content: 'Learn techniques like React.memo, useMemo, and useCallback for performance optimization.' },
                    { title: 'React Best Practices', description: 'Follow React best practices', content: 'Learn best practices for writing maintainable, scalable React applications.' }
                ]
            }
        ]
    },
    'nodejs-backend': {
        title: 'Node.js Backend',
        description: 'Master server-side JavaScript with Node.js. APIs, databases, authentication, and deployment.',
        type: 'programming',
        difficulty: 'medium',
        duration: '9 weeks',
        rating: 4.7,
        weeks: [
            {
                title: 'Week 1: Node.js Fundamentals',
                topics: [
                    { title: 'Introduction to Node.js', description: 'Learn Node.js basics', content: 'Node.js is a JavaScript runtime built on Chrome\'s V8 engine that allows you to run JavaScript on the server.' },
                    { title: 'Node.js Setup', description: 'Set up Node.js development environment', content: 'Learn to install Node.js, npm, and set up a development environment for server-side JavaScript.' },
                    { title: 'Modules and Packages', description: 'Use Node.js modules', content: 'Learn about CommonJS modules, require(), module.exports, and npm package management.' },
                    { title: 'File System Operations', description: 'Work with files in Node.js', content: 'Use the fs module to read, write, and manipulate files in Node.js applications.' },
                    { title: 'Event Loop', description: 'Understand Node.js event loop', content: 'Learn about Node.js event-driven architecture and the event loop for asynchronous operations.' }
                ]
            },
            {
                title: 'Week 2: Asynchronous Programming',
                topics: [
                    { title: 'Callbacks', description: 'Use callback functions', content: 'Callbacks are functions passed as arguments to other functions and executed at a later time.' },
                    { title: 'Promises', description: 'Work with promises', content: 'Promises provide a cleaner way to handle asynchronous operations compared to callbacks.' },
                    { title: 'Async/Await', description: 'Use async/await syntax', content: 'Async/await provides a more readable way to work with promises in Node.js.' },
                    { title: 'Error Handling', description: 'Handle errors in async code', content: 'Learn to properly handle errors in asynchronous Node.js applications.' },
                    { title: 'Event Emitters', description: 'Use EventEmitter class', content: 'Learn to create and use custom event emitters for event-driven programming.' }
                ]
            },
            {
                title: 'Week 3: HTTP and Web Servers',
                topics: [
                    { title: 'HTTP Module', description: 'Create HTTP servers', content: 'Use Node.js built-in http module to create web servers and handle HTTP requests.' },
                    { title: 'Express.js Basics', description: 'Introduction to Express.js', content: 'Express.js is a minimal web framework for Node.js that simplifies server creation.' },
                    { title: 'Routing', description: 'Set up routes in Express', content: 'Learn to define routes for different HTTP methods and URL patterns in Express applications.' },
                    { title: 'Middleware', description: 'Use Express middleware', content: 'Middleware functions execute during the request-response cycle and can modify requests and responses.' },
                    { title: 'Request and Response', description: 'Handle requests and responses', content: 'Learn to access request data and send responses in Express applications.' }
                ]
            },
            {
                title: 'Week 4: RESTful APIs',
                topics: [
                    { title: 'REST Principles', description: 'Understand REST architecture', content: 'Learn about REST principles and how to design RESTful APIs.' },
                    { title: 'API Design', description: 'Design RESTful APIs', content: 'Learn best practices for designing RESTful APIs including URL structure and HTTP methods.' },
                    { title: 'CRUD Operations', description: 'Implement CRUD operations', content: 'Create APIs for Create, Read, Update, and Delete operations using Express.js.' },
                    { title: 'API Documentation', description: 'Document APIs', content: 'Learn to document APIs using tools like Swagger/OpenAPI for better developer experience.' },
                    { title: 'API Testing', description: 'Test REST APIs', content: 'Learn to test REST APIs using tools like Postman and automated testing frameworks.' }
                ]
            },
            {
                title: 'Week 5: Database Integration',
                topics: [
                    { title: 'Database Concepts', description: 'Understand database basics', content: 'Learn about different types of databases and when to use each type.' },
                    { title: 'MongoDB with Mongoose', description: 'Use MongoDB in Node.js', content: 'Learn to integrate MongoDB with Node.js using Mongoose ODM for data modeling.' },
                    { title: 'SQL Databases', description: 'Use SQL databases', content: 'Learn to connect to SQL databases like PostgreSQL or MySQL using Node.js drivers.' },
                    { title: 'Database Queries', description: 'Perform database operations', content: 'Learn to perform CRUD operations and complex queries on databases.' },
                    { title: 'Database Best Practices', description: 'Database design best practices', content: 'Learn best practices for database design, indexing, and performance optimization.' }
                ]
            },
            {
                title: 'Week 6: Authentication and Security',
                topics: [
                    { title: 'Authentication Concepts', description: 'Understand authentication', content: 'Learn about different authentication methods and security concepts.' },
                    { title: 'JWT Tokens', description: 'Implement JWT authentication', content: 'Learn to implement JSON Web Token authentication in Node.js applications.' },
                    { title: 'Password Hashing', description: 'Secure password storage', content: 'Learn to hash passwords using bcrypt and other secure hashing algorithms.' },
                    { title: 'Session Management', description: 'Manage user sessions', content: 'Learn to implement session-based authentication using express-session.' },
                    { title: 'Security Best Practices', description: 'Secure Node.js applications', content: 'Learn about common security vulnerabilities and how to prevent them in Node.js apps.' }
                ]
            },
            {
                title: 'Week 7: Advanced Express Features',
                topics: [
                    { title: 'Express Middleware', description: 'Create custom middleware', content: 'Learn to create custom middleware functions for authentication, logging, and other purposes.' },
                    { title: 'Template Engines', description: 'Use template engines', content: 'Learn to use template engines like EJS, Handlebars, or Pug for server-side rendering.' },
                    { title: 'File Uploads', description: 'Handle file uploads', content: 'Learn to handle file uploads using multer middleware in Express applications.' },
                    { title: 'WebSockets', description: 'Implement real-time communication', content: 'Learn to use Socket.io for real-time bidirectional communication between client and server.' },
                    { title: 'API Rate Limiting', description: 'Implement rate limiting', content: 'Learn to implement rate limiting to protect APIs from abuse and ensure fair usage.' }
                ]
            },
            {
                title: 'Week 8: Testing and Debugging',
                topics: [
                    { title: 'Testing Strategies', description: 'Plan testing for Node.js apps', content: 'Learn about different types of testing including unit, integration, and end-to-end testing.' },
                    { title: 'Jest Testing', description: 'Use Jest for testing', content: 'Learn to write and run tests for Node.js applications using Jest testing framework.' },
                    { title: 'API Testing', description: 'Test APIs', content: 'Learn to test REST APIs using tools like Supertest for integration testing.' },
                    { title: 'Debugging Techniques', description: 'Debug Node.js applications', content: 'Learn debugging techniques and tools for Node.js applications.' },
                    { title: 'Error Monitoring', description: 'Monitor application errors', content: 'Learn to implement error monitoring and logging for production Node.js applications.' }
                ]
            },
            {
                title: 'Week 9: Deployment and DevOps',
                topics: [
                    { title: 'Application Packaging', description: 'Package Node.js applications', content: 'Learn to package Node.js applications for deployment using npm scripts and build tools.' },
                    { title: 'Environment Configuration', description: 'Manage environments', content: 'Learn to manage different environments (development, staging, production) using environment variables.' },
                    { title: 'Docker Integration', description: 'Containerize Node.js apps', content: 'Learn to create Docker containers for Node.js applications and use Docker Compose.' },
                    { title: 'Cloud Deployment', description: 'Deploy to cloud platforms', content: 'Learn to deploy Node.js applications to cloud platforms like AWS, Heroku, or DigitalOcean.' },
                    { title: 'CI/CD Pipeline', description: 'Set up continuous deployment', content: 'Learn to set up continuous integration and deployment pipelines for Node.js applications.' }
                ]
            }
        ]
    },
    'english-mastery': {
        title: 'English Mastery',
        description: 'Improve your English fluency with native speakers. Grammar, pronunciation, and conversation practice.',
        type: 'spoken',
        difficulty: 'easy',
        duration: '6 weeks',
        rating: 4.9,
        weeks: [
            {
                title: 'Week 1: English Fundamentals',
                topics: [
                    { title: 'English Alphabet and Sounds', description: 'Master English pronunciation', content: 'Learn the English alphabet, phonetic sounds, and basic pronunciation rules for clear communication.' },
                    { title: 'Basic Grammar', description: 'Understand English grammar basics', content: 'Learn about nouns, verbs, adjectives, and basic sentence structure in English.' },
                    { title: 'Common Vocabulary', description: 'Build essential English vocabulary', content: 'Learn 500+ essential English words for daily conversation and basic communication.' },
                    { title: 'Simple Conversations', description: 'Practice basic conversations', content: 'Practice introducing yourself, asking questions, and having simple conversations in English.' },
                    { title: 'Numbers and Time', description: 'Learn numbers and telling time', content: 'Master counting, telling time, dates, and basic numerical expressions in English.' }
                ]
            },
            {
                title: 'Week 2: Grammar and Tenses',
                topics: [
                    { title: 'Present Tenses', description: 'Master present tense forms', content: 'Learn present simple, present continuous, and present perfect tenses with proper usage.' },
                    { title: 'Past Tenses', description: 'Understand past tense forms', content: 'Master past simple, past continuous, and past perfect tenses for storytelling.' },
                    { title: 'Future Tenses', description: 'Express future plans and predictions', content: 'Learn will, going to, and present continuous for future expressions.' },
                    { title: 'Modal Verbs', description: 'Use modal verbs effectively', content: 'Master can, could, should, must, and other modal verbs for expressing ability and necessity.' },
                    { title: 'Conditional Sentences', description: 'Create conditional statements', content: 'Learn first, second, and third conditional forms for hypothetical situations.' }
                ]
            },
            {
                title: 'Week 3: Advanced Grammar',
                topics: [
                    { title: 'Passive Voice', description: 'Use passive voice correctly', content: 'Learn when and how to use passive voice in formal and informal contexts.' },
                    { title: 'Reported Speech', description: 'Report what others said', content: 'Master indirect speech, reporting verbs, and tense changes in reported speech.' },
                    { title: 'Relative Clauses', description: 'Add detail with relative clauses', content: 'Learn who, which, that, and whose to add descriptive information to sentences.' },
                    { title: 'Gerunds and Infinitives', description: 'Use gerunds and infinitives', content: 'Understand when to use -ing forms versus infinitive forms of verbs.' },
                    { title: 'Articles and Prepositions', description: 'Master articles and prepositions', content: 'Learn proper use of a, an, the, and common prepositions in English.' }
                ]
            },
            {
                title: 'Week 4: Conversation Skills',
                topics: [
                    { title: 'Speaking Fluently', description: 'Improve speaking fluency', content: 'Practice speaking exercises to build confidence and fluency in English conversation.' },
                    { title: 'Listening Comprehension', description: 'Enhance listening skills', content: 'Practice listening to various accents and speeds to improve comprehension.' },
                    { title: 'Pronunciation Practice', description: 'Perfect English pronunciation', content: 'Focus on difficult sounds, stress patterns, and intonation in English.' },
                    { title: 'Idioms and Expressions', description: 'Use common English idioms', content: 'Learn popular English idioms, phrasal verbs, and expressions for natural communication.' },
                    { title: 'Cultural Context', description: 'Understand English-speaking cultures', content: 'Learn about cultural nuances and context in English-speaking countries.' }
                ]
            },
            {
                title: 'Week 5: Advanced Communication',
                topics: [
                    { title: 'Formal vs Informal English', description: 'Use appropriate register', content: 'Learn to distinguish between formal and informal English for different situations.' },
                    { title: 'Business English', description: 'Master professional communication', content: 'Learn business vocabulary, email writing, and professional presentation skills.' },
                    { title: 'Academic English', description: 'Write and speak academically', content: 'Develop skills for academic writing, research, and scholarly communication.' },
                    { title: 'Debate and Discussion', description: 'Participate in debates', content: 'Learn to express opinions, argue points, and participate in group discussions.' },
                    { title: 'Public Speaking', description: 'Deliver presentations confidently', content: 'Master public speaking skills, presentation techniques, and audience engagement.' }
                ]
            }
        ]
    },
    'french-language': {
        title: 'French Language',
        description: 'Learn French from basics to conversation. Grammar, vocabulary, and cultural insights from France.',
        type: 'spoken',
        difficulty: 'medium',
        duration: '8 weeks',
        rating: 4.8,
        weeks: [
            {
                title: 'Week 1: French Basics',
                topics: [
                    { title: 'French Alphabet and Pronunciation', description: 'Master French sounds', content: 'Learn the French alphabet, nasal sounds, and pronunciation rules unique to French.' },
                    { title: 'Basic Greetings', description: 'Learn French greetings and introductions', content: 'Master bonjour, au revoir, comment allez-vous, and other essential French greetings.' },
                    { title: 'Numbers 1-100', description: 'Count in French', content: 'Learn French numbers from 1 to 100 and how to use them in daily situations.' },
                    { title: 'Days and Months', description: 'Express time in French', content: 'Learn days of the week, months, seasons, and time expressions in French.' },
                    { title: 'Basic Vocabulary', description: 'Build essential French vocabulary', content: 'Learn 300+ essential French words for family, colors, food, and common objects.' }
                ]
            },
            {
                title: 'Week 2: French Grammar Fundamentals',
                topics: [
                    { title: 'Articles and Gender', description: 'Understand French articles', content: 'Learn le, la, les, un, une, des and understand masculine/feminine noun genders.' },
                    { title: 'Present Tense Verbs', description: 'Conjugate regular verbs', content: 'Master -er, -ir, and -re verb conjugations in present tense.' },
                    { title: 'Adjectives', description: 'Use French adjectives', content: 'Learn adjective agreement, placement, and common descriptive words.' },
                    { title: 'Question Formation', description: 'Ask questions in French', content: 'Learn different ways to form questions using est-ce que, inversion, and question words.' },
                    { title: 'Negation', description: 'Express negation', content: 'Master ne...pas and other negation structures in French.' }
                ]
            },
            {
                title: 'Week 3: Intermediate Grammar',
                topics: [
                    { title: 'Past Tense (Passé Composé)', description: 'Talk about the past', content: 'Learn passé composé with avoir and être for describing past events.' },
                    { title: 'Future Tense', description: 'Express future plans', content: 'Master future tense formation and usage for plans and predictions.' },
                    { title: 'Reflexive Verbs', description: 'Use reflexive verbs', content: 'Learn se laver, se lever, and other reflexive verbs for daily activities.' },
                    { title: 'Possessive Adjectives', description: 'Express possession', content: 'Master mon, ma, mes, ton, ta, tes, and other possessive forms.' },
                    { title: 'Prepositions', description: 'Use French prepositions', content: 'Learn à, de, dans, sur, and other common prepositions with their uses.' }
                ]
            },
            {
                title: 'Week 4: Conversation and Culture',
                topics: [
                    { title: 'Shopping and Dining', description: 'Navigate French shopping and restaurants', content: 'Learn vocabulary and phrases for shopping, ordering food, and dining out.' },
                    { title: 'Travel French', description: 'Travel confidently in French-speaking countries', content: 'Master travel vocabulary, directions, and tourist situations.' },
                    { title: 'French Culture', description: 'Understand French customs and traditions', content: 'Learn about French culture, etiquette, and social customs.' },
                    { title: 'Idioms and Expressions', description: 'Use French idioms', content: 'Learn common French expressions, idioms, and colloquialisms.' },
                    { title: 'Listening Practice', description: 'Improve French listening skills', content: 'Practice listening to French conversations, news, and media.' }
                ]
            },
            {
                title: 'Week 5: Advanced Communication',
                topics: [
                    { title: 'Subjunctive Mood', description: 'Use subjunctive expressions', content: 'Learn when and how to use the subjunctive mood in French.' },
                    { title: 'Conditional Tense', description: 'Express conditions and wishes', content: 'Master conditional tense for hypothetical situations and polite requests.' },
                    { title: 'Complex Sentences', description: 'Build complex sentences', content: 'Learn to combine clauses and create sophisticated French sentences.' },
                    { title: 'Formal vs Informal', description: 'Use appropriate French register', content: 'Distinguish between formal and informal French for different contexts.' },
                    { title: 'French Literature', description: 'Introduction to French literature', content: 'Explore French poetry, prose, and literary traditions.' }
                ]
            }
        ]
    },
    'spanish-language': {
        title: 'Spanish Language',
        description: 'Master Spanish with interactive lessons. From beginner to advanced conversation and business Spanish.',
        type: 'spoken',
        difficulty: 'medium',
        duration: '10 weeks',
        rating: 4.7,
        weeks: [
            {
                title: 'Week 1: Spanish Fundamentals',
                topics: [
                    { title: 'Spanish Alphabet and Pronunciation', description: 'Master Spanish sounds', content: 'Learn the Spanish alphabet, pronunciation rules, and accent marks (tildes).' },
                    { title: 'Basic Greetings and Introductions', description: 'Start conversations in Spanish', content: 'Learn hola, buenos días, mucho gusto, and essential Spanish greetings.' },
                    { title: 'Numbers and Time', description: 'Count and tell time in Spanish', content: 'Master Spanish numbers, telling time, dates, and time expressions.' },
                    { title: 'Family and Relationships', description: 'Talk about family in Spanish', content: 'Learn family vocabulary and describe relationships in Spanish.' },
                    { title: 'Colors and Descriptions', description: 'Describe things in Spanish', content: 'Learn colors, basic adjectives, and how to describe people and objects.' }
                ]
            },
            {
                title: 'Week 2: Grammar Basics',
                topics: [
                    { title: 'Gender and Articles', description: 'Understand Spanish gender system', content: 'Learn el, la, los, las, un, una, and masculine/feminine noun patterns.' },
                    { title: 'Present Tense Verbs', description: 'Conjugate regular verbs', content: 'Master -ar, -er, -ir verb conjugations in present tense.' },
                    { title: 'Ser vs Estar', description: 'Use ser and estar correctly', content: 'Learn the difference between ser and estar for describing states and characteristics.' },
                    { title: 'Adjectives and Agreement', description: 'Use Spanish adjectives', content: 'Master adjective agreement and placement in Spanish sentences.' },
                    { title: 'Question Words', description: 'Ask questions in Spanish', content: 'Learn quién, qué, cuándo, dónde, por qué, and cómo for asking questions.' }
                ]
            },
            {
                title: 'Week 3: Intermediate Grammar',
                topics: [
                    { title: 'Past Tense (Pretérito)', description: 'Talk about completed actions', content: 'Learn pretérito tense for describing past events and completed actions.' },
                    { title: 'Imperfect Tense', description: 'Describe ongoing past actions', content: 'Master imperfect tense for descriptions, habits, and ongoing past actions.' },
                    { title: 'Future Tense', description: 'Express future plans', content: 'Learn future tense formation and usage for plans and predictions.' },
                    { title: 'Reflexive Verbs', description: 'Use reflexive verbs', content: 'Learn lavarse, vestirse, and other reflexive verbs for daily activities.' },
                    { title: 'Direct and Indirect Objects', description: 'Use object pronouns', content: 'Master me, te, lo, la, nos, os, los, las and indirect object pronouns.' }
                ]
            },
            {
                title: 'Week 4: Practical Spanish',
                topics: [
                    { title: 'Shopping and Money', description: 'Navigate Spanish shopping', content: 'Learn shopping vocabulary, prices, and money expressions in Spanish.' },
                    { title: 'Food and Dining', description: 'Order food in Spanish', content: 'Master restaurant vocabulary, ordering food, and dining expressions.' },
                    { title: 'Travel and Transportation', description: 'Travel in Spanish-speaking countries', content: 'Learn travel vocabulary, directions, and transportation in Spanish.' },
                    { title: 'Spanish Culture', description: 'Understand Hispanic cultures', content: 'Learn about Spanish and Latin American cultures, traditions, and customs.' },
                    { title: 'Listening and Speaking', description: 'Improve Spanish communication', content: 'Practice listening to Spanish speakers and improve pronunciation.' }
                ]
            },
            {
                title: 'Week 5: Advanced Spanish',
                topics: [
                    { title: 'Subjunctive Mood', description: 'Use subjunctive expressions', content: 'Learn when and how to use the subjunctive mood in Spanish.' },
                    { title: 'Conditional Tense', description: 'Express conditions and wishes', content: 'Master conditional tense for hypothetical situations and polite requests.' },
                    { title: 'Business Spanish', description: 'Professional Spanish communication', content: 'Learn business vocabulary, formal expressions, and professional communication.' },
                    { title: 'Spanish Literature', description: 'Introduction to Spanish literature', content: 'Explore Spanish poetry, novels, and literary traditions.' },
                    { title: 'Regional Variations', description: 'Understand Spanish dialects', content: 'Learn about different Spanish dialects and regional variations.' }
                ]
            }
        ]
    },
    'german-language': {
        title: 'German Language',
        description: 'Learn German grammar and conversation. Perfect for business, travel, and academic purposes.',
        type: 'spoken',
        difficulty: 'hard',
        duration: '12 weeks',
        rating: 4.6,
        weeks: [
            {
                title: 'Week 1: German Basics',
                topics: [
                    { title: 'German Alphabet and Pronunciation', description: 'Master German sounds', content: 'Learn the German alphabet, umlauts (ä, ö, ü), and pronunciation rules.' },
                    { title: 'Basic Greetings', description: 'Learn German greetings', content: 'Master guten Tag, auf Wiedersehen, wie geht es Ihnen, and essential greetings.' },
                    { title: 'Numbers and Counting', description: 'Count in German', content: 'Learn German numbers from 1 to 100 and ordinal numbers.' },
                    { title: 'Days, Months, Seasons', description: 'Express time in German', content: 'Learn days of the week, months, seasons, and time expressions.' },
                    { title: 'Basic Vocabulary', description: 'Build essential German vocabulary', content: 'Learn 400+ essential German words for daily communication.' }
                ]
            },
            {
                title: 'Week 2: German Grammar Fundamentals',
                topics: [
                    { title: 'Articles and Gender', description: 'Understand German articles', content: 'Learn der, die, das, ein, eine, and masculine/feminine/neuter noun genders.' },
                    { title: 'Present Tense Verbs', description: 'Conjugate German verbs', content: 'Master regular and irregular verb conjugations in present tense.' },
                    { title: 'Adjectives and Declension', description: 'Use German adjectives', content: 'Learn adjective declension and agreement with nouns.' },
                    { title: 'Question Formation', description: 'Ask questions in German', content: 'Learn question words and how to form questions in German.' },
                    { title: 'Negation', description: 'Express negation', content: 'Master nicht and kein for expressing negation in German.' }
                ]
            },
            {
                title: 'Week 3: Intermediate Grammar',
                topics: [
                    { title: 'Past Tense (Perfekt)', description: 'Talk about the past', content: 'Learn Perfekt tense with haben and sein for describing past events.' },
                    { title: 'Future Tense', description: 'Express future plans', content: 'Master future tense formation and usage in German.' },
                    { title: 'Modal Verbs', description: 'Use German modal verbs', content: 'Learn können, müssen, sollen, wollen, dürfen, and mögen.' },
                    { title: 'Cases (Nominative, Accusative)', description: 'Understand German cases', content: 'Learn nominative and accusative cases and their usage.' },
                    { title: 'Prepositions', description: 'Use German prepositions', content: 'Learn common German prepositions and their cases.' }
                ]
            },
            {
                title: 'Week 4: Advanced Grammar',
                topics: [
                    { title: 'Dative and Genitive Cases', description: 'Master all German cases', content: 'Learn dative and genitive cases for complete case mastery.' },
                    { title: 'Subjunctive Mood', description: 'Use subjunctive expressions', content: 'Learn Konjunktiv I and II for expressing wishes and hypothetical situations.' },
                    { title: 'Complex Sentences', description: 'Build complex German sentences', content: 'Learn subordinate clauses and sentence structure.' },
                    { title: 'German Culture', description: 'Understand German customs', content: 'Learn about German culture, traditions, and social etiquette.' },
                    { title: 'Listening Practice', description: 'Improve German listening skills', content: 'Practice listening to German conversations and media.' }
                ]
            },
            {
                title: 'Week 5: Business and Academic German',
                topics: [
                    { title: 'Business German', description: 'Professional German communication', content: 'Learn business vocabulary, formal expressions, and professional communication.' },
                    { title: 'Academic German', description: 'Scholarly German writing', content: 'Develop skills for academic writing and scholarly communication in German.' },
                    { title: 'German Literature', description: 'Introduction to German literature', content: 'Explore German poetry, novels, and literary traditions.' },
                    { title: 'Regional Variations', description: 'Understand German dialects', content: 'Learn about different German dialects and regional variations.' },
                    { title: 'Advanced Conversation', description: 'Master German conversation', content: 'Practice advanced conversation skills and cultural nuances.' }
                ]
            }
        ]
    },
    'japanese-language': {
        title: 'Japanese Language',
        description: 'Master Japanese with hiragana, katakana, and kanji. Learn pronunciation and cultural context.',
        type: 'spoken',
        difficulty: 'hard',
        duration: '16 weeks',
        rating: 4.5,
        weeks: [
            {
                title: 'Week 1: Japanese Writing Systems',
                topics: [
                    { title: 'Hiragana Basics', description: 'Learn hiragana characters', content: 'Master all 46 hiragana characters and their pronunciation for basic Japanese writing.' },
                    { title: 'Katakana Basics', description: 'Learn katakana characters', content: 'Master all 46 katakana characters used for foreign words and emphasis.' },
                    { title: 'Basic Kanji', description: 'Introduction to kanji', content: 'Learn 50 essential kanji characters for numbers, time, and basic concepts.' },
                    { title: 'Japanese Pronunciation', description: 'Master Japanese sounds', content: 'Learn Japanese phonetics, pitch accent, and pronunciation rules.' },
                    { title: 'Basic Greetings', description: 'Learn Japanese greetings', content: 'Master konnichiwa, arigatou, sumimasen, and essential Japanese greetings.' }
                ]
            },
            {
                title: 'Week 2: Japanese Grammar Fundamentals',
                topics: [
                    { title: 'Particles (wa, ga, wo)', description: 'Understand Japanese particles', content: 'Learn essential particles wa, ga, wo, ni, de, and their functions.' },
                    { title: 'Present Tense Verbs', description: 'Conjugate Japanese verbs', content: 'Master -u, -ru, and irregular verb conjugations in present tense.' },
                    { title: 'Adjectives', description: 'Use Japanese adjectives', content: 'Learn i-adjectives and na-adjectives with proper conjugation.' },
                    { title: 'Numbers and Counting', description: 'Count in Japanese', content: 'Learn Japanese numbers, counters, and counting systems.' },
                    { title: 'Basic Vocabulary', description: 'Build essential Japanese vocabulary', content: 'Learn 300+ essential Japanese words for daily communication.' }
                ]
            },
            {
                title: 'Week 3: Intermediate Grammar',
                topics: [
                    { title: 'Past Tense', description: 'Talk about the past', content: 'Learn past tense conjugations for verbs and adjectives.' },
                    { title: 'Te-form', description: 'Use te-form constructions', content: 'Master te-form for requests, commands, and continuous actions.' },
                    { title: 'Potential Form', description: 'Express ability', content: 'Learn to express ability and possibility in Japanese.' },
                    { title: 'Honorifics', description: 'Use polite language', content: 'Learn desu/masu forms and basic honorific expressions.' },
                    { title: 'Question Formation', description: 'Ask questions in Japanese', content: 'Learn question words and how to form questions in Japanese.' }
                ]
            },
            {
                title: 'Week 4: Practical Japanese',
                topics: [
                    { title: 'Shopping and Money', description: 'Navigate Japanese shopping', content: 'Learn shopping vocabulary, prices, and money expressions.' },
                    { title: 'Food and Dining', description: 'Order food in Japanese', content: 'Master restaurant vocabulary, ordering food, and dining etiquette.' },
                    { title: 'Travel Japanese', description: 'Travel in Japan', content: 'Learn travel vocabulary, directions, and tourist situations.' },
                    { title: 'Japanese Culture', description: 'Understand Japanese customs', content: 'Learn about Japanese culture, etiquette, and social customs.' },
                    { title: 'Listening Practice', description: 'Improve Japanese listening skills', content: 'Practice listening to Japanese conversations and media.' }
                ]
            },
            {
                title: 'Week 5: Advanced Japanese',
                topics: [
                    { title: 'Conditional Forms', description: 'Express conditions', content: 'Learn tara, ba, and nara conditional forms for hypothetical situations.' },
                    { title: 'Passive and Causative', description: 'Use passive and causative forms', content: 'Master passive and causative verb forms in Japanese.' },
                    { title: 'Business Japanese', description: 'Professional Japanese communication', content: 'Learn business vocabulary, formal expressions, and keigo.' },
                    { title: 'Japanese Literature', description: 'Introduction to Japanese literature', content: 'Explore Japanese poetry, novels, and literary traditions.' },
                    { title: 'Advanced Kanji', description: 'Master more kanji', content: 'Learn additional kanji characters for advanced reading and writing.' }
                ]
            }
        ]
    },
    'chinese-language': {
        title: 'Chinese Language',
        description: 'Learn Mandarin Chinese with pinyin and characters. Business Chinese and cultural understanding.',
        type: 'spoken',
        difficulty: 'hard',
        duration: '14 weeks',
        rating: 4.4,
        weeks: [
            {
                title: 'Week 1: Chinese Fundamentals',
                topics: [
                    { title: 'Pinyin System', description: 'Master Chinese pronunciation', content: 'Learn pinyin romanization, tones, and pronunciation rules for Mandarin Chinese.' },
                    { title: 'Four Tones', description: 'Master Chinese tones', content: 'Learn the four tones (mā, má, mǎ, mà) and tone combinations in Chinese.' },
                    { title: 'Basic Characters', description: 'Learn essential Chinese characters', content: 'Master 100 essential Chinese characters for numbers, family, and basic concepts.' },
                    { title: 'Basic Greetings', description: 'Learn Chinese greetings', content: 'Master nǐ hǎo, zài jiàn, xiè xie, and essential Chinese greetings.' },
                    { title: 'Numbers and Counting', description: 'Count in Chinese', content: 'Learn Chinese numbers from 1 to 100 and counting systems.' }
                ]
            },
            {
                title: 'Week 2: Chinese Grammar Basics',
                topics: [
                    { title: 'Word Order', description: 'Understand Chinese sentence structure', content: 'Learn Subject-Verb-Object word order and basic sentence patterns.' },
                    { title: 'Measure Words', description: 'Use Chinese measure words', content: 'Master common measure words like 个, 只, 张, 本 for counting objects.' },
                    { title: 'Time Expressions', description: 'Express time in Chinese', content: 'Learn time vocabulary, days, months, and temporal expressions.' },
                    { title: 'Basic Questions', description: 'Ask questions in Chinese', content: 'Learn question words like 什么, 哪里, 什么时候, 怎么, and question formation.' },
                    { title: 'Basic Vocabulary', description: 'Build essential Chinese vocabulary', content: 'Learn 400+ essential Chinese words for daily communication.' }
                ]
            },
            {
                title: 'Week 3: Intermediate Grammar',
                topics: [
                    { title: 'Aspect Markers', description: 'Express time aspects', content: 'Learn le, guo, zhe aspect markers for expressing completed and ongoing actions.' },
                    { title: 'Modal Verbs', description: 'Use Chinese modal verbs', content: 'Master 会, 能, 可以, 应该, 必须 for expressing ability and necessity.' },
                    { title: 'Comparisons', description: 'Make comparisons in Chinese', content: 'Learn 比, 更, 最 for making comparisons and expressing superlatives.' },
                    { title: 'Directional Complements', description: 'Express direction and result', content: 'Learn directional complements like 来, 去, 上, 下 for movement and result.' },
                    { title: 'Negation', description: 'Express negation', content: 'Master 不, 没, 别 for different types of negation in Chinese.' }
                ]
            },
            {
                title: 'Week 4: Practical Chinese',
                topics: [
                    { title: 'Shopping and Money', description: 'Navigate Chinese shopping', content: 'Learn shopping vocabulary, prices, and money expressions in Chinese.' },
                    { title: 'Food and Dining', description: 'Order food in Chinese', content: 'Master restaurant vocabulary, ordering food, and dining etiquette.' },
                    { title: 'Travel Chinese', description: 'Travel in Chinese-speaking regions', content: 'Learn travel vocabulary, directions, and tourist situations.' },
                    { title: 'Chinese Culture', description: 'Understand Chinese customs', content: 'Learn about Chinese culture, traditions, festivals, and social customs.' },
                    { title: 'Listening Practice', description: 'Improve Chinese listening skills', content: 'Practice listening to Chinese conversations and media.' }
                ]
            },
            {
                title: 'Week 5: Advanced Chinese',
                topics: [
                    { title: 'Complex Sentences', description: 'Build complex Chinese sentences', content: 'Learn subordinate clauses, conjunctions, and complex sentence structures.' },
                    { title: 'Business Chinese', description: 'Professional Chinese communication', content: 'Learn business vocabulary, formal expressions, and professional communication.' },
                    { title: 'Chinese Literature', description: 'Introduction to Chinese literature', content: 'Explore Chinese poetry, classical literature, and modern works.' },
                    { title: 'Regional Variations', description: 'Understand Chinese dialects', content: 'Learn about different Chinese dialects and regional variations.' },
                    { title: 'Advanced Characters', description: 'Master more Chinese characters', content: 'Learn additional characters for advanced reading and writing proficiency.' }
                ]
            }
        ]
    },
    'tamil-language': {
        title: 'Tamil Language',
        description: 'Learn Tamil script and conversation. Perfect for connecting with Tamil culture and heritage.',
        type: 'spoken',
        difficulty: 'medium',
        duration: '8 weeks',
        rating: 4.7,
        weeks: [
            {
                title: 'Week 1: Tamil Script and Basics',
                topics: [
                    { title: 'Tamil Alphabet', description: 'Learn Tamil script', content: 'Master the Tamil alphabet (247 characters) including vowels, consonants, and compound letters.' },
                    { title: 'Basic Pronunciation', description: 'Master Tamil pronunciation', content: 'Learn Tamil phonetics, pronunciation rules, and sound variations.' },
                    { title: 'Basic Greetings', description: 'Learn Tamil greetings', content: 'Master vanakkam, nandri, kaalai vanakkam, and essential Tamil greetings.' },
                    { title: 'Numbers and Counting', description: 'Count in Tamil', content: 'Learn Tamil numbers from 1 to 100 and counting systems.' },
                    { title: 'Basic Vocabulary', description: 'Build essential Tamil vocabulary', content: 'Learn 300+ essential Tamil words for family, colors, and daily objects.' }
                ]
            },
            {
                title: 'Week 2: Tamil Grammar Fundamentals',
                topics: [
                    { title: 'Noun Cases', description: 'Understand Tamil noun cases', content: 'Learn Tamil noun cases and their usage in sentence construction.' },
                    { title: 'Present Tense Verbs', description: 'Conjugate Tamil verbs', content: 'Master Tamil verb conjugations in present tense for different persons.' },
                    { title: 'Adjectives', description: 'Use Tamil adjectives', content: 'Learn Tamil adjectives and their agreement with nouns.' },
                    { title: 'Question Formation', description: 'Ask questions in Tamil', content: 'Learn Tamil question words and how to form questions.' },
                    { title: 'Basic Sentence Structure', description: 'Build Tamil sentences', content: 'Learn basic Tamil sentence patterns and word order.' }
                ]
            },
            {
                title: 'Week 3: Intermediate Grammar',
                topics: [
                    { title: 'Past Tense', description: 'Talk about the past', content: 'Learn Tamil past tense conjugations for verbs and adjectives.' },
                    { title: 'Future Tense', description: 'Express future plans', content: 'Master Tamil future tense formation and usage.' },
                    { title: 'Modal Verbs', description: 'Use Tamil modal expressions', content: 'Learn Tamil expressions for ability, necessity, and possibility.' },
                    { title: 'Pronouns', description: 'Use Tamil pronouns', content: 'Master Tamil personal, possessive, and demonstrative pronouns.' },
                    { title: 'Postpositions', description: 'Use Tamil postpositions', content: 'Learn Tamil postpositions and their usage in sentences.' }
                ]
            },
            {
                title: 'Week 4: Practical Tamil',
                topics: [
                    { title: 'Shopping and Money', description: 'Navigate Tamil shopping', content: 'Learn shopping vocabulary, prices, and money expressions in Tamil.' },
                    { title: 'Food and Dining', description: 'Order food in Tamil', content: 'Master restaurant vocabulary, ordering food, and dining expressions.' },
                    { title: 'Travel Tamil', description: 'Travel in Tamil-speaking regions', content: 'Learn travel vocabulary, directions, and tourist situations.' },
                    { title: 'Tamil Culture', description: 'Understand Tamil customs', content: 'Learn about Tamil culture, traditions, festivals, and social customs.' },
                    { title: 'Listening Practice', description: 'Improve Tamil listening skills', content: 'Practice listening to Tamil conversations and media.' }
                ]
            },
            {
                title: 'Week 5: Advanced Tamil',
                topics: [
                    { title: 'Complex Grammar', description: 'Master advanced Tamil grammar', content: 'Learn complex sentence structures, subordinate clauses, and advanced grammar.' },
                    { title: 'Tamil Literature', description: 'Introduction to Tamil literature', content: 'Explore Tamil poetry, classical literature, and modern Tamil works.' },
                    { title: 'Regional Variations', description: 'Understand Tamil dialects', content: 'Learn about different Tamil dialects and regional variations.' },
                    { title: 'Formal vs Informal', description: 'Use appropriate Tamil register', content: 'Distinguish between formal and informal Tamil for different contexts.' },
                    { title: 'Advanced Conversation', description: 'Master Tamil conversation', content: 'Practice advanced conversation skills and cultural nuances in Tamil.' }
                ]
            }
        ]
    },
    'hindi-language': {
        title: 'Hindi Language',
        description: 'Master Hindi with Devanagari script. From basic conversation to advanced business Hindi.',
        type: 'spoken',
        difficulty: 'easy',
        duration: '6 weeks',
        rating: 4.8,
        weeks: [
            {
                title: 'Week 1: Hindi Script and Basics',
                topics: [
                    { title: 'Devanagari Script', description: 'Learn Hindi alphabet', content: 'Master the Devanagari script including vowels (स्वर) and consonants (व्यंजन).' },
                    { title: 'Basic Pronunciation', description: 'Master Hindi pronunciation', content: 'Learn Hindi phonetics, pronunciation rules, and sound variations.' },
                    { title: 'Basic Greetings', description: 'Learn Hindi greetings', content: 'Master namaste, dhanyavaad, shubh prabhaat, and essential Hindi greetings.' },
                    { title: 'Numbers and Counting', description: 'Count in Hindi', content: 'Learn Hindi numbers from 1 to 100 and counting systems.' },
                    { title: 'Basic Vocabulary', description: 'Build essential Hindi vocabulary', content: 'Learn 300+ essential Hindi words for family, colors, and daily objects.' }
                ]
            },
            {
                title: 'Week 2: Hindi Grammar Fundamentals',
                topics: [
                    { title: 'Gender System', description: 'Understand Hindi gender', content: 'Learn masculine (पुल्लिंग) and feminine (स्त्रीलिंग) noun genders in Hindi.' },
                    { title: 'Present Tense Verbs', description: 'Conjugate Hindi verbs', content: 'Master Hindi verb conjugations in present tense for different persons.' },
                    { title: 'Adjectives', description: 'Use Hindi adjectives', content: 'Learn Hindi adjectives and their agreement with nouns.' },
                    { title: 'Question Formation', description: 'Ask questions in Hindi', content: 'Learn Hindi question words (क्या, कहाँ, कब, कैसे) and question formation.' },
                    { title: 'Basic Sentence Structure', description: 'Build Hindi sentences', content: 'Learn basic Hindi sentence patterns and word order.' }
                ]
            },
            {
                title: 'Week 3: Intermediate Grammar',
                topics: [
                    { title: 'Past Tense', description: 'Talk about the past', content: 'Learn Hindi past tense conjugations for verbs and adjectives.' },
                    { title: 'Future Tense', description: 'Express future plans', content: 'Master Hindi future tense formation and usage.' },
                    { title: 'Modal Verbs', description: 'Use Hindi modal expressions', content: 'Learn Hindi expressions for ability (सकना), necessity (चाहिए), and possibility.' },
                    { title: 'Pronouns', description: 'Use Hindi pronouns', content: 'Master Hindi personal, possessive, and demonstrative pronouns.' },
                    { title: 'Postpositions', description: 'Use Hindi postpositions', content: 'Learn Hindi postpositions (का, के, की, में, पर) and their usage.' }
                ]
            },
            {
                title: 'Week 4: Practical Hindi',
                topics: [
                    { title: 'Shopping and Money', description: 'Navigate Hindi shopping', content: 'Learn shopping vocabulary, prices, and money expressions in Hindi.' },
                    { title: 'Food and Dining', description: 'Order food in Hindi', content: 'Master restaurant vocabulary, ordering food, and dining expressions.' },
                    { title: 'Travel Hindi', description: 'Travel in Hindi-speaking regions', content: 'Learn travel vocabulary, directions, and tourist situations.' },
                    { title: 'Hindi Culture', description: 'Understand Hindi customs', content: 'Learn about Hindi culture, traditions, festivals, and social customs.' },
                    { title: 'Listening Practice', description: 'Improve Hindi listening skills', content: 'Practice listening to Hindi conversations and media.' }
                ]
            },
            {
                title: 'Week 5: Advanced Hindi',
                topics: [
                    { title: 'Complex Grammar', description: 'Master advanced Hindi grammar', content: 'Learn complex sentence structures, subordinate clauses, and advanced grammar.' },
                    { title: 'Business Hindi', description: 'Professional Hindi communication', content: 'Learn business vocabulary, formal expressions, and professional communication.' },
                    { title: 'Hindi Literature', description: 'Introduction to Hindi literature', content: 'Explore Hindi poetry, classical literature, and modern Hindi works.' },
                    { title: 'Regional Variations', description: 'Understand Hindi dialects', content: 'Learn about different Hindi dialects and regional variations.' },
                    { title: 'Advanced Conversation', description: 'Master Hindi conversation', content: 'Practice advanced conversation skills and cultural nuances in Hindi.' }
                ]
            }
        ]
    }
};

// Quiz Data
const quizData = {
    
    'html-fundamentals': [
    {
        question: 'What does HTML stand for?',
        options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink and Text Markup Language'],
        correct: 0,
        explanation: 'HTML stands for HyperText Markup Language, which is the standard markup language for creating web pages.'
    },
    {
        question: 'Which HTML tag is used to create a hyperlink?',
        options: ['&lt;link&gt;', '&lt;a&gt;', '&lt;href&gt;', '&lt;url&gt;'],
        correct: 1,
        explanation: 'The &lt;a&gt; tag is used to create hyperlinks in HTML. It stands for "anchor" and uses the href attribute to specify the destination URL.'
    },
    {
        question: 'What is the correct HTML structure for a basic webpage?',
        options: ['&lt;html&gt;&lt;head&gt;&lt;body&gt;&lt;/body&gt;&lt;/head&gt;&lt;/html&gt;', '&lt;html&gt;&lt;body&gt;&lt;head&gt;&lt;/head&gt;&lt;/body&gt;&lt;/html&gt;', '&lt;html&gt;&lt;head&gt;&lt;/head&gt;&lt;body&gt;&lt;/body&gt;&lt;/html&gt;', '&lt;head&gt;&lt;html&gt;&lt;body&gt;&lt;/body&gt;&lt;/html&gt;&lt;/head&gt;'],
        correct: 2,
        explanation: 'The correct HTML structure is &lt;html&gt;&lt;head&gt;&lt;/head&gt;&lt;body&gt;&lt;/body&gt;&lt;/html&gt; where the head contains metadata and the body contains visible content.'
    },
    {
        question: 'Which attribute is used to make an input field required?',
        options: ['mandatory', 'required', 'necessary', 'compulsory'],
        correct: 1,
        explanation: 'The "required" attribute is used to make an input field mandatory in HTML5 forms.'
    },
    {
        question: 'What is the purpose of the &lt;meta&gt; tag?',
        options: ['To create metadata', 'To display text', 'To create links', 'To format content'],
        correct: 0,
        explanation: 'The &lt;meta&gt; tag is used to provide metadata about the HTML document, such as character encoding, viewport settings, and SEO information.'
    },
    {
        question: 'Which HTML tag is used to create the largest heading?',
        options: ['&lt;h6&gt;', '&lt;h1&gt;', '&lt;head&gt;', '&lt;header&gt;'],
        correct: 1,
        explanation: '&lt;h1&gt; is used to create the largest heading, while &lt;h6&gt; creates the smallest heading.'
    },
    {
        question: 'What does the &lt;br&gt; tag do?',
        options: ['Creates a bold text', 'Creates a line break', 'Creates a paragraph', 'Creates a link'],
        correct: 1,
        explanation: 'The &lt;br&gt; tag creates a line break in HTML, forcing text to continue on the next line.'
    },
    {
        question: 'Which HTML tag is used to create an unordered list?',
        options: ['&lt;ol&gt;', '&lt;ul&gt;', '&lt;li&gt;', '&lt;list&gt;'],
        correct: 1,
        explanation: '&lt;ul&gt; creates an unordered list (bullet points), while &lt;ol&gt; creates an ordered list (numbered).'
    },
    {
        question: 'What is the correct way to add an image in HTML?',
        options: ['&lt;img src="image.jpg"&gt;', '&lt;image src="image.jpg"&gt;', '&lt;img href="image.jpg"&gt;', '&lt;picture src="image.jpg"&gt;'],
        correct: 0,
        explanation: 'The correct syntax is &lt;img src="image.jpg"&gt; where src specifies the image source.'
    },
    {
        question: 'Which HTML5 semantic element is used for navigation?',
        options: ['&lt;menu&gt;', '&lt;nav&gt;', '&lt;navigation&gt;', '&lt;navigate&gt;'],
        correct: 1,
        explanation: '&lt;nav&gt; is the HTML5 semantic element used to define navigation links.'
    },
    {
        question: 'What does the &lt;strong&gt; tag do?',
        options: ['Creates italic text', 'Creates bold text', 'Creates underlined text', 'Creates colored text'],
        correct: 1,
        explanation: '&lt;strong&gt; creates bold text and indicates that the content is important.'
    },
    {
        question: 'Which attribute is used to provide alternative text for images?',
        options: ['title', 'alt', 'description', 'caption'],
        correct: 1,
        explanation: 'The "alt" attribute provides alternative text for images, which is important for accessibility.'
    },
    {
        question: 'What is the purpose of the &lt;div&gt; tag?',
        options: ['Creates a table', 'Creates a container', 'Creates a link', 'Creates a list'],
        correct: 1,
        explanation: '&lt;div&gt; is a generic container element used to group other elements for styling or scripting purposes.'
    },
    {
        question: 'Which HTML tag is used to create a table row?',
        options: ['&lt;row&gt;', '&lt;tr&gt;', '&lt;table-row&gt;', '&lt;trow&gt;'],
        correct: 1,
        explanation: '&lt;tr&gt; stands for "table row" and is used to create rows in HTML tables.'
    },
    {
        question: 'What does the &lt;em&gt; tag do?',
        options: ['Creates bold text', 'Creates italic text', 'Creates underlined text', 'Creates large text'],
        correct: 1,
        explanation: '&lt;em&gt; creates italic text and indicates emphasis on the content.'
    },
    {
        question: 'Which HTML5 element is used for article content?',
        options: ['&lt;section&gt;', '&lt;article&gt;', '&lt;content&gt;', '&lt;main&gt;'],
        correct: 1,
        explanation: '&lt;article&gt; is used to define independent, self-contained content that could be distributed separately.'
    },
    {
        question: 'What is the correct way to create a form in HTML?',
        options: ['&lt;form&gt;', '&lt;input-form&gt;', '&lt;web-form&gt;', '&lt;data-form&gt;'],
        correct: 0,
        explanation: '&lt;form&gt; is the correct tag to create a form in HTML.'
    },
    {
        question: 'Which HTML tag is used to create a table header cell?',
        options: ['&lt;td&gt;', '&lt;th&gt;', '&lt;header&gt;', '&lt;thead&gt;'],
        correct: 1,
        explanation: '&lt;th&gt; stands for "table header" and is used to create header cells in tables.'
    },
    {
        question: 'What does the &lt;span&gt; tag do?',
        options: ['Creates a line break', 'Creates a paragraph', 'Creates an inline container', 'Creates a table'],
        correct: 2,
        explanation: '&lt;span&gt; is an inline container element used to group inline elements for styling purposes.'
    },
    {
        question: 'Which HTML5 element is used for the main content area?',
        options: ['&lt;content&gt;', '&lt;main&gt;', '&lt;body&gt;', '&lt;primary&gt;'],
        correct: 1,
        explanation: '&lt;main&gt; represents the main content of the document, excluding headers, footers, and navigation.'
    },
    {
        question: 'What is the purpose of the &lt;title&gt; tag?',
        options: ['Creates page headings', 'Sets the page title', 'Creates links', 'Creates tables'],
        correct: 1,
        explanation: '&lt;title&gt; sets the title of the document, which appears in the browser tab and search results.'
    },
    {
        question: 'Which HTML tag is used to create a horizontal line?',
        options: ['&lt;line&gt;', '&lt;hr&gt;', '&lt;horizontal&gt;', '&lt;divider&gt;'],
        correct: 1,
        explanation: '&lt;hr&gt; creates a horizontal rule (line) used to separate content sections.'
    },
    {
        question: 'What does the &lt;blockquote&gt; tag do?',
        options: ['Creates a table', 'Creates a quote', 'Creates a list', 'Creates a form'],
        correct: 1,
        explanation: '&lt;blockquote&gt; is used to define a section that is quoted from another source.'
    },
    {
        question: 'Which HTML5 element is used for side content?',
        options: ['&lt;sidebar&gt;', '&lt;aside&gt;', '&lt;side&gt;', '&lt;secondary&gt;'],
        correct: 1,
        explanation: '&lt;aside&gt; is used for content that is tangentially related to the main content, like sidebars.'
    },
    {
        question: 'What is the correct way to create a comment in HTML?',
        options: ['&lt;!-- comment --&gt;', '// comment', '/* comment */', '# comment'],
        correct: 0,
        explanation: 'HTML comments are created using &lt;!-- comment --&gt; syntax.'
    }
],

    'javascript-mastery': [
        {
            question: 'What is the difference between let and var in JavaScript?',
            options: ['No difference', 'let has block scope, var has function scope', 'var is newer than let', 'let is only for numbers'],
            correct: 1,
            explanation: 'let has block scope (limited to the block where it is declared) while var has function scope (accessible throughout the entire function).'
        },
        {
            question: 'What will this code output: console.log(typeof null)?',
            options: ['null', 'undefined', 'object', 'string'],
            correct: 2,
            explanation: 'typeof null returns "object" in JavaScript, which is considered a bug in the language but is maintained for backward compatibility.'
        },
        {
            question: 'What is a closure in JavaScript?',
            options: ['A function that returns another function', 'A function that has access to variables in its outer scope', 'A built-in JavaScript method', 'A type of loop'],
            correct: 1,
            explanation: 'A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has returned.'
        },
        {
            question: 'What does the === operator do in JavaScript?',
            options: ['Assigns a value', 'Compares values and types', 'Adds two numbers', 'Creates an object'],
            correct: 1,
            explanation: 'The === operator performs strict equality comparison, checking both value and type, unlike == which performs type coercion.'
        },
        {
            question: 'What is the purpose of the async/await keywords?',
            options: ['To create loops', 'To handle asynchronous operations', 'To declare variables', 'To create objects'],
            correct: 1,
            explanation: 'async/await is used to handle asynchronous operations in a more readable way than traditional promises or callbacks.'
        },
        {
            question: 'What does the map() method do?',
            options: ['Filters array elements', 'Creates a new array with transformed elements', 'Sorts array elements', 'Reverses array elements'],
            correct: 1,
            explanation: 'map() creates a new array by calling a function on every element of the original array.'
        },
        {
            question: 'What is hoisting in JavaScript?',
            options: ['Moving variables to the top', 'A lifting mechanism', 'Variable and function declarations are moved to the top of their scope', 'A type of loop'],
            correct: 2,
            explanation: 'Hoisting is JavaScript\'s behavior of moving variable and function declarations to the top of their containing scope.'
        },
        {
            question: 'What does the filter() method do?',
            options: ['Sorts array elements', 'Creates a new array with elements that pass a test', 'Maps array elements', 'Reverses array elements'],
            correct: 1,
            explanation: 'filter() creates a new array with all elements that pass the test implemented by the provided function.'
        },
        {
            question: 'What is the difference between null and undefined?',
            options: ['No difference', 'null is assigned, undefined is not', 'undefined is assigned, null is not', 'Both mean the same thing'],
            correct: 1,
            explanation: 'null is an assigned value that represents "no value", while undefined means a variable has been declared but not assigned a value.'
        },
        {
            question: 'What does the reduce() method do?',
            options: ['Reduces array size', 'Applies a function to reduce array to a single value', 'Removes duplicates', 'Sorts array'],
            correct: 1,
            explanation: 'reduce() applies a function against an accumulator and each element to reduce it to a single value.'
        },
        {
            question: 'What is an arrow function?',
            options: ['A function with arrows', 'A shorter syntax for writing functions', 'A type of loop', 'A built-in method'],
            correct: 1,
            explanation: 'Arrow functions provide a shorter syntax for writing functions and have lexical this binding.'
        },
        {
            question: 'What does the spread operator (...) do?',
            options: ['Spreads butter', 'Expands iterables into individual elements', 'Creates arrays', 'Sorts elements'],
            correct: 1,
            explanation: 'The spread operator expands iterables (arrays, objects) into individual elements.'
        },
        {
            question: 'What is destructuring in JavaScript?',
            options: ['Destroying variables', 'Extracting values from arrays or objects into variables', 'Creating arrays', 'Sorting data'],
            correct: 1,
            explanation: 'Destructuring allows extracting values from arrays or properties from objects into distinct variables.'
        },
        {
            question: 'What is the purpose of the Promise object?',
            options: ['Creates arrays', 'Handles asynchronous operations', 'Sorts data', 'Creates loops'],
            correct: 1,
            explanation: 'Promise represents the eventual completion or failure of an asynchronous operation.'
        },
        {
            question: 'What does the forEach() method do?',
            options: ['Creates a new array', 'Executes a function for each array element', 'Sorts array elements', 'Filters array elements'],
            correct: 1,
            explanation: 'forEach() executes a provided function once for each array element.'
        },
        {
            question: 'What is the difference between == and ===?',
            options: ['No difference', '== compares value and type, === compares only value', '=== compares value and type, == compares only value', 'Both are the same'],
            correct: 2,
            explanation: '=== (strict equality) compares both value and type, while == (loose equality) performs type coercion.'
        },
        {
            question: 'What does the slice() method do?',
            options: ['Modifies original array', 'Returns a shallow copy of a portion of an array', 'Sorts array', 'Filters array'],
            correct: 1,
            explanation: 'slice() returns a shallow copy of a portion of an array into a new array object.'
        },
        {
            question: 'What is the purpose of the bind() method?',
            options: ['Creates arrays', 'Creates a new function with a specific this value', 'Sorts data', 'Filters data'],
            correct: 1,
            explanation: 'bind() creates a new function that, when called, has its this keyword set to the provided value.'
        },
        {
            question: 'What does the splice() method do?',
            options: ['Returns a copy', 'Changes the contents of an array by removing or adding elements', 'Sorts array', 'Filters array'],
            correct: 1,
            explanation: 'splice() changes the contents of an array by removing existing elements and/or adding new elements.'
        },
        {
            question: 'What is the purpose of the call() method?',
            options: ['Creates arrays', 'Calls a function with a given this value and arguments', 'Sorts data', 'Filters data'],
            correct: 1,
            explanation: 'call() calls a function with a given this value and arguments provided individually.'
        },
        {
            question: 'What does the apply() method do?',
            options: ['Creates arrays', 'Calls a function with a given this value and arguments as an array', 'Sorts data', 'Filters data'],
            correct: 1,
            explanation: 'apply() calls a function with a given this value and arguments provided as an array.'
        },
        {
            question: 'What is the purpose of the Object.keys() method?',
            options: ['Creates objects', 'Returns an array of a given object\'s property names', 'Sorts objects', 'Filters objects'],
            correct: 1,
            explanation: 'Object.keys() returns an array of a given object\'s own enumerable property names.'
        },
        {
            question: 'What does the Object.assign() method do?',
            options: ['Creates arrays', 'Copies all enumerable properties from source objects to target object', 'Sorts objects', 'Filters objects'],
            correct: 1,
            explanation: 'Object.assign() copies all enumerable properties from one or more source objects to a target object.'
        },
        {
            question: 'What is the purpose of the JSON.stringify() method?',
            options: ['Creates JSON', 'Converts a JavaScript object to a JSON string', 'Sorts JSON', 'Filters JSON'],
            correct: 1,
            explanation: 'JSON.stringify() converts a JavaScript object or value to a JSON string.'
        }
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing app...');
    initializeApp();
    setupEventListeners();
    loadUserData();
    initializeTheme();
    setupTypingAnimation();
    setupScrollAnimations();
    
    // Fallback initialization after a short delay
    setTimeout(() => {
        console.log('Fallback initialization...');
        setupEventListeners();
        updateUserInterface();
    }, 100);
});

// Initialize the application
function initializeApp() {
    // Check if user is logged in
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        console.log('User found in localStorage:', currentUser);
    }
    
    // Update user interface based on login status
    updateUserInterface();
    
    // Load course data
    loadCourses();
    
    // Initialize page-specific functionality
    const currentPage = window.location.pathname.split('/').pop();
    switch(currentPage) {
        case 'index.html':
        case '':
            initializeHomePage();
            break;
        case 'courses.html':
            initializeCoursesPage();
            break;
        case 'course.html':
            initializeCoursePage();
            break;
        case 'dashboard.html':
            initializeDashboardPage();
            break;
    }
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Login/logout - Use event delegation for better reliability
    document.addEventListener('click', (e) => {
        // Login button click
        if (e.target.closest('#loginBtn')) {
            e.preventDefault();
            if (currentUser) {
                toggleUserMenu();
            } else {
                showModal('loginModal');
            }
        }
        
        // Logout button click
        if (e.target.closest('#logoutBtn')) {
            e.preventDefault();
            logout();
        }
        
        // Close modal button
        if (e.target.closest('#closeModal')) {
            e.preventDefault();
            hideModal('loginModal');
        }
        
        // Close achievement modal
        if (e.target.closest('#closeAchievement')) {
            e.preventDefault();
            hideModal('achievementModal');
        }
        
        // Close quiz results modal
        if (e.target.closest('#closeQuizResults')) {
            e.preventDefault();
            hideModal('quizResultsModal');
        }
        
        // Close certificate modal
        if (e.target.closest('#closeCert')) {
            e.preventDefault();
            hideModal('certificateModal');
        }
        
        // Modal close on outside click
        if (e.target.classList.contains('modal')) {
            hideModal(e.target.id);
        }
    });
    
    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
}

// Load courses data
function loadCourses() {
    // Initialize courses array with available courses
    courses = Object.keys(courseData).map(courseId => ({
        id: courseId,
        ...courseData[courseId]
    }));
    console.log('Courses loaded:', courses.length);
}

// Load user data from localStorage
function loadUserData() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
    }
    
    const progressData = localStorage.getItem('userProgress');
    if (progressData) {
        userProgress = JSON.parse(progressData);
    }
    
    const achievementsData = localStorage.getItem('achievements');
    if (achievementsData) {
        achievements = JSON.parse(achievementsData);
    }
}

// Save user data to localStorage
function saveUserData() {
    if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
    localStorage.setItem('userProgress', JSON.stringify(userProgress));
    localStorage.setItem('achievements', JSON.stringify(achievements));
}

// Update user interface based on login status
function updateUserInterface() {
    const loginBtn = document.getElementById('loginBtn');
    const userInfo = document.getElementById('userInfo');
    const welcomeText = document.getElementById('welcomeText');
    const dashboardUsername = document.getElementById('dashboardUsername');
    const greetingText = document.getElementById('greetingText');
    
    console.log('Updating UI - Current user:', currentUser);
    
    if (currentUser) {
        // User is logged in - hide login button, show user info
        if (loginBtn) {
            loginBtn.style.display = 'none';
            console.log('Login button hidden');
        }
        if (userInfo) {
            userInfo.style.display = 'flex';
            console.log('User info shown');
        }
        if (welcomeText) {
            welcomeText.textContent = currentUser.username;
            console.log('Username updated:', welcomeText.textContent);
        }
        if (dashboardUsername) {
            dashboardUsername.textContent = currentUser.username;
        }
        if (greetingText) {
            greetingText.textContent = `Hello, ${currentUser.username}!`;
        }
    } else {
        // User is not logged in - show login button, hide user info
        if (loginBtn) {
            loginBtn.style.display = 'flex';
            console.log('Login button shown');
        }
        if (userInfo) {
            userInfo.style.display = 'none';
            console.log('User info hidden');
        }
        if (greetingText) {
            greetingText.textContent = 'Hello, Guest!';
        }
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    
    console.log('Login attempt:', { username, email });
    
    if (username && email) {
        // Set current user
        currentUser = {
            username: username,
            email: email,
            joinDate: new Date().toISOString()
        };
        
        console.log('User set:', currentUser);
        
        // Save to localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Hide modal immediately
        const modal = document.getElementById('loginModal');
        if (modal) {
            modal.style.display = 'none';
            modal.classList.remove('show');
        }
        
        // Update UI immediately
        const loginBtn = document.getElementById('loginBtn');
        const userInfo = document.getElementById('userInfo');
        const welcomeText = document.getElementById('welcomeText');
        
        if (loginBtn) {
            loginBtn.style.display = 'none';
            console.log('Login button hidden');
        }
        
        if (userInfo) {
            userInfo.style.display = 'flex';
            console.log('User info shown');
        }
        
        if (welcomeText) {
            welcomeText.textContent = username;
            console.log('Username updated:', username);
        }
        
        // No welcome popup - just update UI
        
        // Clear form
        document.getElementById('username').value = '';
        document.getElementById('email').value = '';
        
        console.log('Login completed successfully');
    } else {
        showToast('Please fill in all fields', 'error');
    }
}

// Handle logout
function logout() {
    console.log('Logout initiated');
    
    // Clear user data
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    // Update UI immediately
    const loginBtn = document.getElementById('loginBtn');
    const userInfo = document.getElementById('userInfo');
    
    if (loginBtn) {
        loginBtn.style.display = 'flex';
        console.log('Login button shown');
    }
    
    if (userInfo) {
        userInfo.style.display = 'none';
        console.log('User info hidden');
    }
    
    // Show logout message
    showToast('You have been logged out', 'info');
    
    console.log('Logout completed');
}

// Toggle user menu
function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.style.display = userMenu.style.display === 'none' ? 'block' : 'none';
    }
}

// Theme management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }
}

// Modal management
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        modal.style.display = 'flex';
        modal.style.visibility = 'visible';
        modal.style.opacity = '1';
        // Add body scroll lock
        document.body.style.overflow = 'hidden';
        console.log(`Modal ${modalId} shown`);
    } else {
        console.error(`Modal with ID '${modalId}' not found`);
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        modal.style.display = 'none';
        modal.style.visibility = 'hidden';
        modal.style.opacity = '0';
        // Remove body scroll lock
        document.body.style.overflow = 'auto';
        console.log(`Modal ${modalId} hidden`);
    } else {
        console.error(`Modal with ID '${modalId}' not found`);
    }
}

// Toast notifications
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-${getToastIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

function getToastIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Enhanced search functionality
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const courseCards = document.querySelectorAll('.course-card');
    
    console.log('Searching for:', query);
    
    if (query === '') {
        // Show all cards if search is empty
        courseCards.forEach(card => {
            card.style.display = 'block';
            card.style.opacity = '1';
        });
        
        // Hide clear button
        const clearBtn = document.getElementById('clearSearchBtn');
        if (clearBtn) {
            clearBtn.style.display = 'none';
        }
        
        // Hide search results container
        const container = document.getElementById('searchResultsContainer');
        if (container) {
            container.style.display = 'none';
        }
        
        return;
    }
    
    // Show clear button when searching
    const clearBtn = document.getElementById('clearSearchBtn');
    if (clearBtn) {
        clearBtn.style.display = 'inline-block';
    }
    
    let foundResults = 0;
    
    courseCards.forEach(card => {
        const title = card.querySelector('h3') ? card.querySelector('h3').textContent.toLowerCase() : '';
        const description = card.querySelector('.course-description') ? card.querySelector('.course-description').textContent.toLowerCase() : '';
        const cardText = card.textContent.toLowerCase();
        
        // Search in title, description, and all text content
        if (title.includes(query) || description.includes(query) || cardText.includes(query)) {
            card.style.display = 'block';
            card.style.opacity = '1';
            foundResults++;
            console.log('Found match:', title);
        } else {
            card.style.display = 'none';
            card.style.opacity = '0';
        }
    });
    
    // Show search results message
    showSearchResults(query, foundResults);
    
    // Update search results container
    updateSearchResultsContainer(query, foundResults);
}

// Show search results message
function showSearchResults(query, count) {
    // Remove existing search message
    const existingMessage = document.getElementById('searchResultsMessage');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    if (query === '') return;
    
    const message = document.createElement('div');
    message.id = 'searchResultsMessage';
    message.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #007bff;
        color: white;
        padding: 10px 15px;
        border-radius: 5px;
        z-index: 1000;
        font-size: 14px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    `;
    
    if (count > 0) {
        message.innerHTML = `<i class="fas fa-search"></i> Found ${count} course(s) for "${query}"`;
    } else {
        message.innerHTML = `<i class="fas fa-exclamation-triangle"></i> No courses found for "${query}"`;
        message.style.background = '#dc3545';
    }
    
    document.body.appendChild(message);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.parentNode.removeChild(message);
        }
    }, 3000);
}

// Update search results container
function updateSearchResultsContainer(query, count) {
    const container = document.getElementById('searchResultsContainer');
    const title = document.getElementById('searchResultsTitle');
    const text = document.getElementById('searchResultsText');
    
    if (!container || !title || !text) return;
    
    if (query === '') {
        container.style.display = 'none';
        return;
    }
    
    container.style.display = 'block';
    
    if (count > 0) {
        title.textContent = `Search Results for "${query}"`;
        text.textContent = `Found ${count} course(s) matching your search.`;
        container.style.borderLeftColor = '#28a745';
        container.style.background = '#d4edda';
    } else {
        title.textContent = `No Results for "${query}"`;
        text.textContent = `No courses found matching your search. Try different keywords.`;
        container.style.borderLeftColor = '#dc3545';
        container.style.background = '#f8d7da';
    }
}

// Clear search function
function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    
    if (searchInput) {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
    }
    
    if (clearBtn) {
        clearBtn.style.display = 'none';
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('mobile-active');
    }
}

// Navigation functions
function navigateToCourses(type) {
    if (!currentUser) {
        showModal('loginModal');
        return;
    }
    
    window.location.href = `courses.html?type=${type}`;
}

function navigateToCourse(courseId) {
    if (!currentUser) {
        showModal('loginModal');
        return;
    }
    
    window.location.href = `course.html?course=${courseId}`;
}

function navigateToResumeAnalyzer() {
    // Navigate to resume analyzer page
    window.location.href = 'resume-analyzer.html';
}

// Make function globally accessible
window.navigateToResumeAnalyzer = navigateToResumeAnalyzer;

// Typing animation
function setupTypingAnimation() {
    const typingText = document.getElementById('typingText');
    if (typingText) {
        const texts = [
            'Learn Programming...',
            'Learn Languages...',
            'Study With Me...',
            'Master New Skills...'
        ];
        
        let currentIndex = 0;
        let currentText = '';
        let isDeleting = false;
        
        function typeText() {
            const fullText = texts[currentIndex];
            
            if (isDeleting) {
                currentText = fullText.substring(0, currentText.length - 1);
            } else {
                currentText = fullText.substring(0, currentText.length + 1);
            }
            
            typingText.textContent = currentText;
            
            let typeSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && currentText === fullText) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && currentText === '') {
                isDeleting = false;
                currentIndex = (currentIndex + 1) % texts.length;
                typeSpeed = 500;
            }
            
            setTimeout(typeText, typeSpeed);
        }
        
        typeText();
    }
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Home page initialization
function initializeHomePage() {
    // Add scroll animations to sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('animate-on-scroll');
    });
}

// Courses page initialization
function initializeCoursesPage() {
    // Get course type from URL
    const urlParams = new URLSearchParams(window.location.search);
    const courseType = urlParams.get('type');
    
    // Filter courses by type
    if (courseType) {
        const typeFilter = document.getElementById('typeFilter');
        if (typeFilter) {
            typeFilter.value = courseType;
        }
        filterCourses();
    }
    
    // Setup course filters
    setupCourseFilters();
}

// Setup course filters
function setupCourseFilters() {
    const typeFilter = document.getElementById('typeFilter');
    const difficultyFilter = document.getElementById('difficultyFilter');
    const sortFilter = document.getElementById('sortFilter');
    const clearFiltersBtn = document.getElementById('clearFilters');
    
    if (typeFilter) {
        typeFilter.addEventListener('change', filterCourses);
    }
    
    if (difficultyFilter) {
        difficultyFilter.addEventListener('change', filterCourses);
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', sortCourses);
    }
    
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }
}

// Filter courses
function filterCourses() {
    const typeFilter = document.getElementById('typeFilter');
    const difficultyFilter = document.getElementById('difficultyFilter');
    
    const selectedType = typeFilter ? typeFilter.value : 'all';
    const selectedDifficulty = difficultyFilter ? difficultyFilter.value : 'all';
    
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        const cardType = card.dataset.type;
        const cardDifficulty = card.dataset.difficulty;
        
        let showCard = true;
        
        if (selectedType !== 'all' && cardType !== selectedType) {
            showCard = false;
        }
        
        if (selectedDifficulty !== 'all' && cardDifficulty !== selectedDifficulty) {
            showCard = false;
        }
        
        card.style.display = showCard ? 'block' : 'none';
    });
}

// Sort courses
function sortCourses() {
    const sortFilter = document.getElementById('sortFilter');
    const selectedSort = sortFilter ? sortFilter.value : 'name';
    
    const coursesContainer = document.querySelector('.courses-grid');
    const courseCards = Array.from(document.querySelectorAll('.course-card'));
    
    courseCards.sort((a, b) => {
        switch (selectedSort) {
            case 'name':
                return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);
            case 'rating':
                return parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating);
            case 'difficulty':
                const difficultyOrder = { easy: 1, medium: 2, hard: 3 };
                return difficultyOrder[a.dataset.difficulty] - difficultyOrder[b.dataset.difficulty];
            default:
                return 0;
        }
    });
    
    courseCards.forEach(card => coursesContainer.appendChild(card));
}

// Clear filters
function clearFilters() {
    const typeFilter = document.getElementById('typeFilter');
    const difficultyFilter = document.getElementById('difficultyFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (typeFilter) typeFilter.value = 'all';
    if (difficultyFilter) difficultyFilter.value = 'all';
    if (sortFilter) sortFilter.value = 'name';
    
    filterCourses();
    sortCourses();
}

// Course page initialization
function initializeCoursePage() {
    // Initialize user data
    initializeUserData();
    
    // Get course ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('course');
    
    console.log('Initializing course page - Course ID from URL:', courseId);
    console.log('Available courses:', Object.keys(courseData));
    
    if (courseId && courseData[courseId]) {
        currentCourse = courseData[courseId];
        console.log('Course found and set:', currentCourse.title);
        
        // Auto-enroll user in course
        autoEnrollInCourse(courseId);
        
        loadCourseContent();
        setupCourseTabs();
        generateLearningPlan();
    } else {
        // Default to JavaScript course if no course specified
        console.log('Course not found, defaulting to JavaScript Mastery');
        currentCourse = courseData['javascript-mastery'];
        autoEnrollInCourse('javascript-mastery');
        loadCourseContent();
        setupCourseTabs();
        generateLearningPlan();
    }
}

// Load course content
function loadCourseContent() {
    if (!currentCourse) return;
    
    const courseTitle = document.getElementById('courseTitle');
    const courseDescription = document.getElementById('courseDescription');
    
    if (courseTitle) courseTitle.textContent = currentCourse.title;
    if (courseDescription) courseDescription.textContent = currentCourse.description;
    
    // Update progress
    updateCourseProgress();
}

// Setup course tabs
function setupCourseTabs() {
    const navTabs = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            
            // Remove active class from all tabs and contents
            navTabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            
            // Initialize tab content
            if (targetTab === 'quiz') {
                initializeQuiz();
            } else if (targetTab === 'assistant') {
                initializeAssistant();
            }
        });
    });
}

// Generate learning plan
function generateLearningPlan() {
    if (!currentCourse) return;
    
    const weeksContainer = document.getElementById('weeksContainer');
    if (!weeksContainer) return;
    
    weeksContainer.innerHTML = '';
    
    currentCourse.weeks.forEach((week, weekIndex) => {
        const weekCard = createWeekCard(week, weekIndex);
        weeksContainer.appendChild(weekCard);
    });
}

// Create week card
function createWeekCard(week, weekIndex) {
    const weekCard = document.createElement('div');
    weekCard.className = 'week-card';
    
    const isCompleted = isWeekCompleted(weekIndex);
    const isLocked = weekIndex > 0 && !isWeekCompleted(weekIndex - 1);
    
    if (isCompleted) weekCard.classList.add('completed');
    if (isLocked) weekCard.classList.add('locked');
    
    const progress = getWeekProgress(weekIndex);
    
    weekCard.innerHTML = `
        <div class="week-header">
            <h3 class="week-title">${week.title}</h3>
            <div class="week-status ${isCompleted ? 'completed' : isLocked ? 'locked' : ''}">
                ${isCompleted ? '<i class="fas fa-check"></i> Completed' : 
                  isLocked ? '<i class="fas fa-lock"></i> Locked' : 
                  '<i class="fas fa-play"></i> Available'}
            </div>
        </div>
        <div class="week-progress">
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <span class="progress-text">${progress}% Complete</span>
        </div>
        <div class="topics-list">
            ${week.topics.map((topic, topicIndex) => createTopicItem(topic, weekIndex, topicIndex)).join('')}
        </div>
    `;
    
    return weekCard;
}

// Create topic item
function createTopicItem(topic, weekIndex, topicIndex) {
    const isCompleted = isTopicCompleted(weekIndex, topicIndex);
    
    return `
        <div class="topic-item ${isCompleted ? 'completed' : ''}">
            <div class="topic-checkbox">
                ${isCompleted ? '<i class="fas fa-check"></i>' : ''}
            </div>
            <div class="topic-content">
                <div class="topic-title">${topic.title}</div>
                <div class="topic-description">${topic.description}</div>
            </div>
            <div class="topic-actions">
                <button class="topic-btn primary" onclick="openTopicContent(${weekIndex}, ${topicIndex})">
                    <i class="fas fa-play"></i> Start
                </button>
                <button class="topic-btn secondary" onclick="markTopicComplete(${weekIndex}, ${topicIndex})">
                    <i class="fas fa-check"></i> Complete
                </button>
            </div>
        </div>
    `;
}

// Check if week is completed
function isWeekCompleted(weekIndex) {
    if (!currentCourse || !currentCourse.weeks[weekIndex]) return false;
    
    const week = currentCourse.weeks[weekIndex];
    return week.topics.every((_, topicIndex) => isTopicCompleted(weekIndex, topicIndex));
}

// Check if topic is completed
function isTopicCompleted(weekIndex, topicIndex) {
    const courseId = getCurrentCourseId();
    const progressKey = `${courseId}_week${weekIndex}_topic${topicIndex}`;
    return localStorage.getItem(progressKey) === 'completed';
}

// Get week progress
function getWeekProgress(weekIndex) {
    if (!currentCourse || !currentCourse.weeks[weekIndex]) return 0;
    
    const week = currentCourse.weeks[weekIndex];
    const completedTopics = week.topics.filter((_, topicIndex) => isTopicCompleted(weekIndex, topicIndex)).length;
    return Math.round((completedTopics / week.topics.length) * 100);
}

// Get current course ID
function getCurrentCourseId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('course') || 'javascript-mastery';
}

// Mark topic as complete
function markTopicComplete(weekIndex, topicIndex) {
    const courseId = getCurrentCourseId();
    const progressKey = `${courseId}_week${weekIndex}_topic${topicIndex}`;
    
    localStorage.setItem(progressKey, 'completed');
    
    // Ensure course is enrolled
    if (!userData.enrolledCourses.includes(courseId)) {
        enrollInCourse(courseId);
    }
    
    // Update user data
    if (!userData.courseProgress[courseId]) {
        userData.courseProgress[courseId] = {
            completedTopics: [],
            startDate: new Date().toISOString(),
            lastAccessed: new Date().toISOString()
        };
    }
    
    const topicKey = `${weekIndex}_${topicIndex}`;
    if (!userData.courseProgress[courseId].completedTopics.includes(topicKey)) {
        userData.courseProgress[courseId].completedTopics.push(topicKey);
        userData.courseProgress[courseId].lastAccessed = new Date().toISOString();
        
        // Add activity log
        const course = courseData[courseId];
        if (course && currentCourse) {
            const week = currentCourse.weeks[weekIndex];
            const topic = week ? week.topics[topicIndex] : null;
            if (topic) {
                userData.activityLog.unshift({
                    type: 'topic_completed',
                    courseId: courseId,
                    courseName: course.title,
                    topicName: topic.title,
                    date: new Date().toISOString()
                });
                // Keep only last 50 activities
                if (userData.activityLog.length > 50) {
                    userData.activityLog = userData.activityLog.slice(0, 50);
                }
            }
        }
        
        saveUserData();
    }
    
    // Update UI
    generateLearningPlan();
    updateCourseProgress();
    
    // Update study time and streak
    updateStudyTime(5); // 5 minutes per topic
    updateStudyStreak();
    
    // Check for achievements
    checkAchievements();
    
    // Check if course is completed
    checkCourseCompletion(courseId);
    
    // Update dashboard if on dashboard page
    if (window.location.pathname.includes('dashboard.html')) {
        updateDashboardStats();
        displayDashboardContent();
    }
    
    // Show completion message
    showToast('Topic completed! Great job!', 'success');
}

// Open topic content
function openTopicContent(weekIndex, topicIndex) {
    if (!currentCourse || !currentCourse.weeks[weekIndex]) return;
    
    const topic = currentCourse.weeks[weekIndex].topics[topicIndex];
    
    // Create modal for topic content
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content topic-modal">
            <div class="modal-header">
                <h2>${topic.title}</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="topic-content-full">
                    <h3>Description</h3>
                    <p>${topic.description}</p>
                    <h3>Content</h3>
                    <div class="content-text">${topic.content}</div>
                    <div class="topic-actions">
                        <button class="btn-primary" onclick="markTopicComplete(${weekIndex}, ${topicIndex}); this.closest('.modal').remove();">
                            Mark as Complete
                        </button>
                        <button class="btn-secondary" onclick="this.closest('.modal').remove();">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Update course progress
function updateCourseProgress() {
    if (!currentCourse) return;
    
    const totalTopics = currentCourse.weeks.reduce((sum, week) => sum + week.topics.length, 0);
    const completedTopics = currentCourse.weeks.reduce((sum, week, weekIndex) => {
        return sum + week.topics.filter((_, topicIndex) => isTopicCompleted(weekIndex, topicIndex)).length;
    }, 0);
    
    const progress = Math.round((completedTopics / totalTopics) * 100);
    
    // Update progress circle
    const progressCircle = document.getElementById('progressCircle');
    const progressPercent = document.getElementById('progressPercent');
    
    if (progressCircle) {
        const circumference = 2 * Math.PI * 52;
        const offset = circumference - (progress / 100) * circumference;
        progressCircle.style.strokeDashoffset = offset;
    }
    
    if (progressPercent) {
        progressPercent.textContent = `${progress}%`;
    }
    
    // Check if course is completed
    if (progress === 100) {
        showCourseCompletion();
    }
}

// Show course completion
function showCourseCompletion() {
    const certificateModal = document.getElementById('certificateModal');
    if (certificateModal) {
        const certificateName = document.getElementById('certificateName');
        const certificateCourse = document.getElementById('certificateCourse');
        const certificateDate = document.getElementById('certificateDate');
        
        // Get the current course ID from URL to ensure we have the right course
        const courseId = getCurrentCourseId();
        const course = courseData[courseId];
        
        console.log('Course completion - Course ID:', courseId);
        console.log('Course completion - Course data:', course);
        console.log('Course completion - Current course:', currentCourse);
        
        if (certificateName && currentUser) {
            certificateName.textContent = currentUser.username;
        }
        if (certificateCourse) {
            // Use the course from courseData to ensure we have the correct title
            const courseTitle = course ? course.title : (currentCourse ? currentCourse.title : 'Unknown Course');
            certificateCourse.textContent = courseTitle;
            console.log('Certificate course title:', courseTitle);
        }
        if (certificateDate) {
            certificateDate.textContent = new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long' 
            });
        }
        
        // Mark course as completed and award certificate
        if (courseId) {
            completeCourse(courseId);
            
            // Update study time and streak
            updateStudyTime(30); // 30 minutes for completing a course
            updateStudyStreak();
        }
        
        showModal('certificateModal');
    }
}

// Quiz functionality
function initializeQuiz() {
    const quizContent = document.getElementById('quizContent');
    const startQuizBtn = document.getElementById('startQuizBtn');
    const submitQuizBtn = document.getElementById('submitQuizBtn');
    
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', startQuiz);
    }
    
    if (submitQuizBtn) {
        submitQuizBtn.addEventListener('click', submitQuiz);
    }
}

function startQuiz() {
    const courseId = getCurrentCourseId();
    const quiz = quizData[courseId];
    
    if (!quiz) {
        showToast('Quiz not available for this course', 'error');
        return;
    }
    
    isQuizActive = true;
    currentQuizAnswers = {};
    
    // Start timer
    quizTimeLeft = 1200; // 20 minutes
    startQuizTimer();
    
    // Generate quiz content
    generateQuizContent(quiz);
    
    // Show submit button
    const startBtn = document.getElementById('startQuizBtn');
    const submitBtn = document.getElementById('submitQuizBtn');
    
    if (startBtn) startBtn.style.display = 'none';
    if (submitBtn) submitBtn.style.display = 'block';
}

function startQuizTimer() {
    quizTimer = setInterval(() => {
        quizTimeLeft--;
        
        const minutes = Math.floor(quizTimeLeft / 60);
        const seconds = quizTimeLeft % 60;
        const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        const timerElement = document.getElementById('quizTimer');
        if (timerElement) {
            timerElement.textContent = timeString;
        }
        
        if (quizTimeLeft <= 0) {
            clearInterval(quizTimer);
            submitQuiz();
        }
    }, 1000);
}

function generateQuizContent(quiz) {
    const quizContent = document.getElementById('quizContent');
    if (!quizContent) return;
    
    quizContent.innerHTML = quiz.map((question, index) => `
        <div class="question-item">
            <h3 class="question-title">${index + 1}. ${question.question}</h3>
            <div class="options-list">
                ${question.options.map((option, optionIndex) => `
                    <div class="option-item" onclick="selectAnswer(${index}, ${optionIndex})">
                        <div class="option-radio"></div>
                        <span>${option}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function selectAnswer(questionIndex, optionIndex) {
    currentQuizAnswers[questionIndex] = optionIndex;
    
    // Update UI
    const questionItems = document.querySelectorAll('.question-item');
    const optionItems = questionItems[questionIndex].querySelectorAll('.option-item');
    
    optionItems.forEach((item, index) => {
        item.classList.toggle('selected', index === optionIndex);
    });
}

function submitQuiz() {
    if (!isQuizActive) return;
    
    isQuizActive = false;
    clearInterval(quizTimer);
    
    const courseId = getCurrentCourseId();
    const quiz = quizData[courseId];
    
    if (!quiz) return;
    
    let correctAnswers = 0;
    const totalQuestions = quiz.length;
    
    quiz.forEach((question, index) => {
        if (currentQuizAnswers[index] === question.correct) {
            correctAnswers++;
        }
    });
    
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    
    // Save quiz score
    const quizKey = `${courseId}_quiz_score`;
    localStorage.setItem(quizKey, score.toString());
    
    // Update user data with quiz score
    updateQuizScore(courseId, score);
    
    // Award quiz achievement
    if (score >= 80) {
        awardAchievement(`quiz_excellent_${courseId}`, `Quiz Master - ${courseData[courseId]?.title}`, `Scored ${score}% on ${courseData[courseId]?.title} quiz!`);
    } else if (score >= 60) {
        awardAchievement(`quiz_good_${courseId}`, `Quiz Pass - ${courseData[courseId]?.title}`, `Scored ${score}% on ${courseData[courseId]?.title} quiz!`);
    }
    
    // Show results
    showQuizResults(correctAnswers, totalQuestions, score);
    
    // Reset UI
    const startBtn = document.getElementById('startQuizBtn');
    const submitBtn = document.getElementById('submitQuizBtn');
    
    if (startBtn) startBtn.style.display = 'block';
    if (submitBtn) submitBtn.style.display = 'none';
}

function showQuizResults(correct, total, percentage) {
    const modal = document.getElementById('quizResultsModal');
    if (!modal) return;
    
    const scoreElement = document.getElementById('quizScore');
    const percentageElement = document.getElementById('quizPercentage');
    const messageElement = document.getElementById('quizMessage');
    const starsElement = document.getElementById('quizStars');
    
    if (scoreElement) scoreElement.textContent = `${correct}/${total}`;
    if (percentageElement) percentageElement.textContent = `${percentage}%`;
    
    let message = '';
    let stars = 0;
    
    if (percentage >= 90) {
        message = 'Excellent work! You\'re a JavaScript master!';
        stars = 5;
    } else if (percentage >= 80) {
        message = 'Great job! You have a solid understanding.';
        stars = 4;
    } else if (percentage >= 70) {
        message = 'Good work! Keep studying to improve.';
        stars = 3;
    } else if (percentage >= 60) {
        message = 'Not bad, but you can do better!';
        stars = 2;
    } else {
        message = 'Keep studying! Practice makes perfect.';
        stars = 1;
    }
    
    if (messageElement) messageElement.textContent = message;
    
    if (starsElement) {
        starsElement.innerHTML = Array.from({ length: 5 }, (_, i) => 
            `<i class="fas fa-star ${i < stars ? '' : 'empty'}"></i>`
        ).join('');
    }
    
    showModal('quizResultsModal');
}

// AI Assistant functionality
function initializeAssistant() {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const voiceBtn = document.getElementById('voiceBtn');
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    if (voiceBtn) {
        voiceBtn.addEventListener('click', toggleVoiceInput);
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');

    if (!chatInput || !chatMessages) return;

    const userMessage = chatInput.value.trim();
    if (!userMessage) return;

    // Append user message to chat
    appendChatMessage('user', userMessage);
    chatInput.value = '';

    // Show assistant typing indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chat-message assistant typing';
    typingIndicator.innerHTML = `
        <div class="chat-avatar"><i class="fas fa-robot"></i></div>
        <div class="message-content"><em>Typing...</em></div>
    `;
    chatMessages.appendChild(typingIndicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Simulate AI response with basic context-based replies for demo
    setTimeout(() => {
        typingIndicator.remove();
        const aiResponse = generateAIResponse(userMessage);
        appendChatMessage('assistant', aiResponse);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
}

// Appends message to chat
function appendChatMessage(sender, message) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    let avatarHTML = '';
    if (sender === 'user') {
        avatarHTML = `<div class="chat-avatar"><i class="fas fa-user"></i></div>`;
    } else {
        avatarHTML = `<div class="chat-avatar"><i class="fas fa-robot"></i></div>`;
    }
    messageDiv.innerHTML = `
        ${avatarHTML}
        <div class="message-content">${escapeHtml(message)}</div>
    `;
    chatMessages.appendChild(messageDiv);
}

// Basic AI assistant response logic
function generateAIResponse(userMessage) {
    const msg = userMessage.toLowerCase();
    // Simple keyword-based replies
    if (msg.includes('hello') || msg.includes('hi')) {
        return "Hello! How can I assist you with your learning today?";
    } else if (msg.includes('html')) {
        return "HTML (HyperText Markup Language) is the standard markup language used to create web pages. Do you want to learn about its structure or best practices?";
    } else if (msg.includes('javascript')) {
        return "JavaScript is a versatile scripting language used to create dynamic and interactive web content. Are you interested in any specific JS topic?";
    } else if (msg.includes('quiz')) {
        return "You can take a quiz by going to the Quiz tab of your selected course. Let me know if you need tips on how to prepare!";
    } else if (msg.includes('thank')) {
        return "You're welcome! Let me know if you have more questions or need help with any topic.";
    } else if (msg.includes('course')) {
        return "You can browse available courses on the Courses page. Would you like suggestions for a particular subject or level?";
    } else if (msg.includes('help')) {
        return "I can help you with understanding topics, navigating the platform, or general study advice. What do you need help with?";
    } else if (msg.includes('progress')) {
        return "You can track your progress in your dashboard or within each course's learning plan.";
    } else if (msg.match(/what is|explain|define/)) {
        // Attempting to answer simple 'what is' queries contextually
        if (msg.includes('closure')) {
            return "A closure is a function that can access variables from its outer scope even after the outer function has returned.";
        } else if (msg.includes('async') || msg.includes('await')) {
            return "async/await are keywords in JavaScript used for writing asynchronous code in a more readable way.";
        }
    }
    // Default response
    return "I'm here to help! Ask me anything about your courses or topics you're interested in.";
}

// Simple HTML escaping for safe rendering in chat bubbles
function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Optional: Voice input toggle logic (demo only, not functional without browser SpeechRecognition API)
function toggleVoiceInput() {
    showToast('Voice input is not implemented in this demo.', 'warning');
}

// Test function to verify login button functionality
function testLoginButton() {
    console.log('Testing login button...');
    const loginBtn = document.getElementById('loginBtn');
    console.log('Login button found:', loginBtn);
    
    if (loginBtn) {
        console.log('Login button clickable:', !loginBtn.disabled);
        console.log('Login button visible:', loginBtn.offsetParent !== null);
        
        // Test click
        loginBtn.click();
        console.log('Login button clicked successfully');
    } else {
        console.error('Login button not found!');
    }
}

// Make test function available globally for debugging
window.testLoginButton = testLoginButton;

// Debug function to check login state
function debugLoginState() {
    console.log('=== LOGIN DEBUG INFO ===');
    console.log('Current user:', currentUser);
    console.log('Login button:', document.getElementById('loginBtn'));
    console.log('User menu:', document.getElementById('userMenu'));
    console.log('Login modal:', document.getElementById('loginModal'));
    console.log('Welcome text:', document.getElementById('welcomeText'));
    
    const loginBtn = document.getElementById('loginBtn');
    const userMenu = document.getElementById('userMenu');
    
    if (loginBtn) {
        console.log('Login button display:', loginBtn.style.display);
        console.log('Login button visible:', loginBtn.offsetParent !== null);
    }
    
    if (userMenu) {
        console.log('User menu display:', userMenu.style.display);
        console.log('User menu visible:', userMenu.offsetParent !== null);
    }
    
    console.log('=== END DEBUG INFO ===');
}

// Make debug function available globally
window.debugLoginState = debugLoginState;

// Check for achievements
function checkAchievements() {
    if (!currentUser) return;
    
    const courseId = getCurrentCourseId();
    const totalTopics = currentCourse.weeks.reduce((sum, week) => sum + week.topics.length, 0);
    const completedTopics = currentCourse.weeks.reduce((sum, week, weekIndex) => {
        return sum + week.topics.filter((_, topicIndex) => isTopicCompleted(weekIndex, topicIndex)).length;
    }, 0);
    
    // Check for week completion achievements
    currentCourse.weeks.forEach((week, weekIndex) => {
        if (isWeekCompleted(weekIndex)) {
            const achievementKey = `${courseId}_week${weekIndex}_completed`;
            if (!achievements.includes(achievementKey)) {
                achievements.push(achievementKey);
                showAchievement(`Week ${weekIndex + 1} Complete!`, `You've completed ${week.title}!`);
                saveUserData();
            }
        }
    });
    
    // Check for course completion achievement
    if (completedTopics === totalTopics) {
        const courseCompletionKey = `${courseId}_course_completed`;
        if (!achievements.includes(courseCompletionKey)) {
            achievements.push(courseCompletionKey);
            showAchievement('Course Master!', `You've completed the entire ${currentCourse.title} course!`);
            saveUserData();
        }
    }
}

// Show achievement modal
function showAchievement(title, description) {
    const modal = document.getElementById('achievementModal');
    if (modal) {
        const achievementText = document.getElementById('achievementText');
        const badgeName = document.getElementById('badgeName');
        
        if (achievementText) achievementText.textContent = description;
        if (badgeName) badgeName.textContent = title;
        
        showModal('achievementModal');
        
        // Auto-close after 5 seconds
        setTimeout(() => {
            hideModal('achievementModal');
        }, 5000);
    }
}

// Initialize user data from localStorage
function initializeUserData() {
    const savedData = localStorage.getItem('userData');
    if (savedData) {
        userData = { ...userData, ...JSON.parse(savedData) };
    }
}

// Save user data to localStorage
function saveUserData() {
    localStorage.setItem('userData', JSON.stringify(userData));
}

// Enroll user in a course
function enrollInCourse(courseId) {
    if (!userData.enrolledCourses.includes(courseId)) {
        userData.enrolledCourses.push(courseId);
        userData.courseProgress[courseId] = {
            completedTopics: [],
            startDate: new Date().toISOString(),
            lastAccessed: new Date().toISOString()
        };
        
        // Add to activity log
        const course = courseData[courseId];
        if (course) {
            userData.activityLog.unshift({
                type: 'course_enrolled',
                courseId: courseId,
                courseName: course.title,
                date: new Date().toISOString()
            });
        }
        
        saveUserData();
        updateDashboardStats();
        
        // Update dashboard if on dashboard page
        if (window.location.pathname.includes('dashboard.html')) {
            displayDashboardContent();
        }
    }
}

// Mark course as completed and award certificate
function completeCourse(courseId) {
    if (!userData.completedCourses.includes(courseId)) {
        userData.completedCourses.push(courseId);
        
        // Award certificate
        const course = courseData[courseId];
        if (course) {
            const certificate = {
                id: `cert_${courseId}_${Date.now()}`,
                courseId: courseId,
                courseName: course.title,
                earnedDate: new Date().toISOString(),
                score: userData.quizScores[courseId] || 0
            };
            userData.certificates.push(certificate);
            
            // Add to activity log
            userData.activityLog.unshift({
                type: 'course_completed',
                courseId: courseId,
                courseName: course.title,
                date: new Date().toISOString()
            });
            
            // Award achievement
            awardAchievement(`completed_${courseId}`, `Completed ${course.title}`, `Successfully completed the ${course.title} course!`);
            
            // Show notification
            if (window.location.pathname.includes('dashboard.html') || window.location.pathname.includes('course.html')) {
                showToast(`🎉 Course completed! Certificate earned!`, 'success');
            }
        }
        
        saveUserData();
        updateDashboardStats();
        
        // Update dashboard if on dashboard page
        if (window.location.pathname.includes('dashboard.html')) {
            displayDashboardContent();
        }
    }
}

// Check if course is completed based on progress
function checkCourseCompletion(courseId) {
    const course = courseData[courseId];
    if (!course || userData.completedCourses.includes(courseId)) return;
    
    const totalTopics = course.weeks.reduce((sum, week) => sum + week.topics.length, 0);
    const completedTopics = userData.courseProgress[courseId]?.completedTopics?.length || 0;
    
    if (totalTopics > 0 && completedTopics === totalTopics) {
        completeCourse(courseId);
    }
}

// Award achievement
function awardAchievement(id, title, description) {
    if (!userData.achievements.find(a => a.id === id)) {
        const achievement = {
            id: id,
            title: title,
            description: description,
            earnedDate: new Date().toISOString(),
            icon: getAchievementIcon(id)
        };
        userData.achievements.push(achievement);
        saveUserData();
        updateDashboardStats();
    }
}

// Get achievement icon based on type
function getAchievementIcon(achievementId) {
    if (achievementId.includes('completed')) return 'fas fa-certificate';
    if (achievementId.includes('quiz')) return 'fas fa-trophy';
    if (achievementId.includes('streak')) return 'fas fa-fire';
    if (achievementId.includes('first')) return 'fas fa-star';
    return 'fas fa-medal';
}

// Update quiz score
function updateQuizScore(courseId, score) {
    userData.quizScores[courseId] = score;
    saveUserData();
}

// Update study time
function updateStudyTime(minutes) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    // Reset weekly study time if new week
    if (!userData.weeklyStartDate) {
        userData.weeklyStartDate = today.toISOString();
    } else {
        const weekStart = new Date(userData.weeklyStartDate);
        const daysDiff = Math.floor((today - weekStart) / (1000 * 60 * 60 * 24));
        
        // If more than 7 days, reset weekly time
        if (daysDiff >= 7) {
            userData.weeklyStudyTime = 0;
            userData.weeklyStartDate = today.toISOString();
        }
    }
    
    // Update total and weekly study time
    userData.studyTime += minutes;
    userData.weeklyStudyTime += minutes;
    userData.lastStudyDate = now.toISOString();
    
    saveUserData();
    updateDashboardStats();
}

// Update study streak
function updateStudyStreak() {
    const today = new Date().toDateString();
    const lastStudy = userData.lastStudyDate ? new Date(userData.lastStudyDate).toDateString() : null;
    
    if (lastStudy === today) {
        // Already studied today
        return;
    } else if (lastStudy === new Date(Date.now() - 86400000).toDateString()) {
        // Studied yesterday, continue streak
        userData.streak += 1;
    } else {
        // Streak broken
        userData.streak = 1;
    }
    
    saveUserData();
    updateDashboardStats();
}

// Dashboard page initialization
function initializeDashboardPage() {
    // Initialize user data
    initializeUserData();
    
    // Load user progress from localStorage
    loadUserProgress();
    
    // Update study streak on page load
    updateStudyStreak();
    
    // Load user progress and display dashboard content
    updateUserInterface();
    
    // Update dashboard statistics
    updateDashboardStats();
    
    // Display dashboard content
    displayDashboardContent();
    
    // Setup reset progress button
    const resetProgressBtn = document.getElementById('resetProgressBtn');
    const resetProgressModal = document.getElementById('resetProgressModal');
    const closeResetModal = document.getElementById('closeResetModal');
    const cancelReset = document.getElementById('cancelReset');
    const confirmReset = document.getElementById('confirmReset');
    
    if (resetProgressBtn && resetProgressModal) {
        resetProgressBtn.addEventListener('click', function() {
            showModal('resetProgressModal');
        });
    }
    
    if (closeResetModal) {
        closeResetModal.addEventListener('click', function() {
            hideModal('resetProgressModal');
        });
    }
    
    if (cancelReset) {
        cancelReset.addEventListener('click', function() {
            hideModal('resetProgressModal');
        });
    }
    
    if (confirmReset) {
        confirmReset.addEventListener('click', function() {
            resetAllProgress();
            hideModal('resetProgressModal');
            showToast('All progress has been reset', 'info');
        });
    }
    
    // Setup achievement detail modal
    const closeAchievementDetail = document.getElementById('closeAchievementDetail');
    if (closeAchievementDetail) {
        closeAchievementDetail.addEventListener('click', function() {
            hideModal('achievementDetailModal');
        });
    }
    
    // Refresh dashboard when page becomes visible (user returns from another tab/page)
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden && window.location.pathname.includes('dashboard.html')) {
            // Reload user data and refresh dashboard
            initializeUserData();
            loadUserProgress();
            updateStudyStreak();
            updateDashboardStats();
            displayDashboardContent();
        }
    });
    
    // Also refresh when window gains focus
    window.addEventListener('focus', function() {
        if (window.location.pathname.includes('dashboard.html')) {
            initializeUserData();
            loadUserProgress();
            updateStudyStreak();
            updateDashboardStats();
            displayDashboardContent();
        }
    });
}

// Reset all user progress
function resetAllProgress() {
    // Reset user data
    userData = {
        enrolledCourses: [],
        completedCourses: [],
        certificates: [],
        achievements: [],
        studyTime: 0,
        weeklyStudyTime: 0,
        weeklyStartDate: null,
        streak: 0,
        lastStudyDate: null,
        quizScores: {},
        courseProgress: {},
        activityLog: []
    };
    
    // Clear all localStorage progress keys
    Object.keys(courseData).forEach(courseId => {
        const course = courseData[courseId];
        if (course) {
            course.weeks.forEach((week, weekIndex) => {
                week.topics.forEach((topic, topicIndex) => {
                    const progressKey = `${courseId}_week${weekIndex}_topic${topicIndex}`;
                    localStorage.removeItem(progressKey);
                });
            });
        }
    });
    
    // Save reset data
    saveUserData();
    
    // Refresh dashboard
    updateDashboardStats();
    displayDashboardContent();
}

// Load user progress from localStorage and sync with userData
function loadUserProgress() {
    // Load all course progress from localStorage
    Object.keys(courseData).forEach(courseId => {
        const course = courseData[courseId];
        if (!course) return;
        
        // Check if user has any progress in this course
        let hasProgress = false;
        course.weeks.forEach((week, weekIndex) => {
            week.topics.forEach((topic, topicIndex) => {
                const progressKey = `${courseId}_week${weekIndex}_topic${topicIndex}`;
                if (localStorage.getItem(progressKey) === 'completed') {
                    hasProgress = true;
                    
                    // Ensure course is enrolled
                    if (!userData.enrolledCourses.includes(courseId)) {
                        enrollInCourse(courseId);
                    }
                    
                    // Update course progress
                    if (!userData.courseProgress[courseId]) {
                        userData.courseProgress[courseId] = {
                            completedTopics: [],
                            startDate: new Date().toISOString(),
                            lastAccessed: new Date().toISOString()
                        };
                    }
                    
                    const topicKey = `${weekIndex}_${topicIndex}`;
                    if (!userData.courseProgress[courseId].completedTopics.includes(topicKey)) {
                        userData.courseProgress[courseId].completedTopics.push(topicKey);
                    }
                }
            });
        });
        
        // Check if course is completed
        if (hasProgress) {
            const totalTopics = course.weeks.reduce((sum, week) => sum + week.topics.length, 0);
            const completedTopics = userData.courseProgress[courseId]?.completedTopics?.length || 0;
            
            if (completedTopics === totalTopics && !userData.completedCourses.includes(courseId)) {
                // Course is completed but not marked - mark it now
                completeCourse(courseId);
            }
        }
    });
    
    saveUserData();
}

// Update dashboard statistics
function updateDashboardStats() {
    // Update total courses enrolled
    const totalCoursesEl = document.getElementById('totalCourses');
    if (totalCoursesEl) {
        totalCoursesEl.textContent = userData.enrolledCourses.length;
    }
    
    // Update total achievements
    const totalAchievementsEl = document.getElementById('totalAchievements');
    if (totalAchievementsEl) {
        totalAchievementsEl.textContent = userData.achievements.length;
    }
    
    // Update total study hours (convert minutes to hours)
    const totalHoursEl = document.getElementById('totalHours');
    if (totalHoursEl) {
        const hours = Math.round(userData.studyTime / 60);
        totalHoursEl.textContent = hours;
    }
    
    // Update total certificates
    const totalCertificatesEl = document.getElementById('totalCertificates');
    if (totalCertificatesEl) {
        totalCertificatesEl.textContent = userData.certificates.length;
    }
    
    // Update study streak
    const studyStreakEl = document.getElementById('studyStreak');
    if (studyStreakEl) {
        studyStreakEl.textContent = userData.streak;
    }
    
    // Update weekly goal progress (use weekly study time, not total)
    const weeklyGoalProgressEl = document.getElementById('weeklyGoalProgress');
    const weeklyGoalTextEl = document.getElementById('weeklyGoalText');
    if (weeklyGoalProgressEl && weeklyGoalTextEl) {
        const weeklyGoalHours = 10; // 10 hours per week goal
        const weeklyHours = Math.round(userData.weeklyStudyTime / 60);
        const goalProgress = Math.min((weeklyHours / weeklyGoalHours) * 100, 100);
        weeklyGoalProgressEl.style.width = `${goalProgress}%`;
        weeklyGoalTextEl.textContent = `${weeklyHours}/${weeklyGoalHours} hours`;
    }
}

// Display dashboard content
function displayDashboardContent() {
    displayCourseProgress();
    displayAchievements();
    displayCertificates();
    displayRecentActivity();
    displayLeaderboard();
}

// Display course progress
function displayCourseProgress() {
    const progressOverview = document.getElementById('progressOverview');
    if (!progressOverview) return;
    
    let progressHTML = '';
    
    userData.enrolledCourses.forEach(courseId => {
        const course = courseData[courseId];
        if (course) {
            const progress = getCourseProgressPercentage(courseId);
            const isCompleted = userData.completedCourses.includes(courseId);
            
            progressHTML += `
                <div class="progress-card ${isCompleted ? 'completed' : ''}">
                    <div class="progress-card-header">
                        <h3>${course.title}</h3>
                        <span class="progress-percentage">${progress}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                    <div class="progress-card-footer">
                        <span class="course-type">${course.type}</span>
                        <span class="course-difficulty ${course.difficulty}">${course.difficulty}</span>
                        ${isCompleted ? '<span class="completed-badge"><i class="fas fa-check"></i> Completed</span>' : ''}
                    </div>
                </div>
            `;
        }
    });
    
    if (progressHTML === '') {
        progressHTML = '<p class="no-progress">No courses enrolled yet. <a href="courses.html">Browse courses</a> to get started!</p>';
    }
    
    progressOverview.innerHTML = progressHTML;
}

// Get course progress percentage
function getCourseProgressPercentage(courseId) {
    const course = courseData[courseId];
    if (!course) return 0;
    
    const totalTopics = course.weeks.reduce((sum, week) => sum + week.topics.length, 0);
    const completedTopics = userData.courseProgress[courseId]?.completedTopics?.length || 0;
    
    return totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
}

// Display achievements
function displayAchievements() {
    const achievementsGrid = document.getElementById('achievementsGrid');
    const achievementCount = document.getElementById('achievementCount');
    
    if (!achievementsGrid) return;
    
    let achievementsHTML = '';
    
    userData.achievements.forEach(achievement => {
        achievementsHTML += `
            <div class="achievement-item earned" onclick="showAchievementDetail('${achievement.id}')">
                <div class="achievement-icon">
                    <i class="${achievement.icon}"></i>
                </div>
                <div class="achievement-content">
                    <h4>${achievement.title}</h4>
                    <p>${achievement.description}</p>
                    <span class="achievement-date">${new Date(achievement.earnedDate).toLocaleDateString()}</span>
                </div>
            </div>
        `;
    });
    
    if (achievementsHTML === '') {
        achievementsHTML = '<p class="no-achievements">Complete courses to earn achievements!</p>';
    }
    
    achievementsGrid.innerHTML = achievementsHTML;
    
    if (achievementCount) {
        achievementCount.textContent = `${userData.achievements.length}/20`;
    }
}

// Display certificates
function displayCertificates() {
    const certificatesGrid = document.getElementById('certificatesGrid');
    if (!certificatesGrid) return;
    
    let certificatesHTML = '';
    
    userData.certificates.forEach(certificate => {
        certificatesHTML += `
            <div class="certificate-item">
                <div class="certificate-icon">
                    <i class="fas fa-certificate"></i>
                </div>
                <div class="certificate-content">
                    <h4>${certificate.courseName}</h4>
                    <p>Certificate of Completion</p>
                    <span class="certificate-date">${new Date(certificate.earnedDate).toLocaleDateString()}</span>
                    <div class="certificate-score">Score: ${certificate.score}%</div>
                </div>
                <button class="btn-secondary btn-sm" onclick="downloadCertificate('${certificate.id}')">
                    <i class="fas fa-download"></i>
                </button>
            </div>
        `;
    });
    
    if (certificatesHTML === '') {
        certificatesHTML = '<p class="no-certificates">Complete courses to earn certificates!</p>';
    }
    
    certificatesGrid.innerHTML = certificatesHTML;
}

// Display recent activity
function displayRecentActivity() {
    const activityFeed = document.getElementById('activityFeed');
    if (!activityFeed) return;
    
    let activities = [];
    
    // Add activities from activity log
    userData.activityLog.forEach(activity => {
        let icon = 'fas fa-book';
        let title = '';
        
        if (activity.type === 'course_completed') {
            icon = 'fas fa-certificate';
            title = `Completed ${activity.courseName}`;
        } else if (activity.type === 'topic_completed') {
            icon = 'fas fa-check-circle';
            title = `Completed topic: ${activity.topicName} in ${activity.courseName}`;
        }
        
        if (title) {
            activities.push({
                type: activity.type,
                title: title,
                date: activity.date,
                icon: icon
            });
        }
    });
    
    // Add course completions from certificates
    userData.certificates.forEach(cert => {
        // Only add if not already in activity log
        const exists = activities.find(a => 
            a.type === 'course_completed' && 
            a.title.includes(cert.courseName) &&
            new Date(a.date).toDateString() === new Date(cert.earnedDate).toDateString()
        );
        
        if (!exists) {
            activities.push({
                type: 'completion',
                title: `Completed ${cert.courseName}`,
                date: cert.earnedDate,
                icon: 'fas fa-certificate'
            });
        }
    });
    
    // Add achievements
    userData.achievements.forEach(achievement => {
        activities.push({
            type: 'achievement',
            title: `Earned: ${achievement.title}`,
            date: achievement.earnedDate,
            icon: achievement.icon
        });
    });
    
    // Sort by date (most recent first)
    activities.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let activityHTML = '';
    activities.slice(0, 10).forEach(activity => {
        const timeAgo = getTimeAgo(new Date(activity.date));
        activityHTML += `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <p class="activity-text">${activity.title}</p>
                    <span class="activity-time">${timeAgo}</span>
                </div>
            </div>
        `;
    });
    
    if (activityHTML === '') {
        activityHTML = '<p class="no-activity">No recent activity. Start learning to see your progress!</p>';
    }
    
    activityFeed.innerHTML = activityHTML;
}

// Helper function to get time ago string
function getTimeAgo(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
}

// Display leaderboard (mock data for now)
function displayLeaderboard() {
    const leaderboard = document.getElementById('leaderboard');
    if (!leaderboard) return;
    
    const mockLeaderboard = [
        { name: 'Alex Johnson', courses: 8, certificates: 6 },
        { name: 'Sarah Chen', courses: 7, certificates: 5 },
        { name: 'Mike Wilson', courses: 6, certificates: 4 },
        { name: 'Emma Davis', courses: 5, certificates: 3 },
        { name: 'You', courses: userData.enrolledCourses.length, certificates: userData.certificates.length }
    ];
    
    let leaderboardHTML = '';
    mockLeaderboard.forEach((user, index) => {
        const isCurrentUser = user.name === 'You';
        leaderboardHTML += `
            <div class="leaderboard-item ${isCurrentUser ? 'current-user' : ''}">
                <div class="leaderboard-rank">${index + 1}</div>
                <div class="leaderboard-info">
                    <h4>${user.name}</h4>
                    <p>${user.courses} courses • ${user.certificates} certificates</p>
                </div>
                ${index < 3 ? `<div class="leaderboard-medal"><i class="fas fa-medal"></i></div>` : ''}
            </div>
        `;
    });
    
    leaderboard.innerHTML = leaderboardHTML;
}

// Display user progress in dashboard
function displayUserProgress() {
    const progressContainer = document.getElementById('progressContainer');
    if (!progressContainer) return;
    
    let progressHTML = '<h3>Your Progress</h3>';
    
    // Show progress for each course
    Object.keys(courseData).forEach(courseId => {
        const course = courseData[courseId];
        const courseProgress = getCourseProgress(courseId);
        
        progressHTML += `
            <div class="progress-item">
                <h4>${course.title}</h4>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${courseProgress}%"></div>
                </div>
                <span>${courseProgress}% Complete</span>
            </div>
        `;
    });
    
    progressContainer.innerHTML = progressHTML;
}

// Get course progress percentage
function getCourseProgress(courseId) {
    const course = courseData[courseId];
    if (!course) return 0;
    
    const totalTopics = course.weeks.reduce((sum, week) => sum + week.topics.length, 0);
    const completedTopics = course.weeks.reduce((sum, week, weekIndex) => {
        return sum + week.topics.filter((_, topicIndex) => isTopicCompleted(weekIndex, topicIndex, courseId)).length;
    }, 0);
    
    return Math.round((completedTopics / totalTopics) * 100);
}

// Check if topic is completed (with course ID parameter)
function isTopicCompleted(weekIndex, topicIndex, courseId = null) {
    const actualCourseId = courseId || getCurrentCourseId();
    const progressKey = `${actualCourseId}_week${weekIndex}_topic${topicIndex}`;
    return localStorage.getItem(progressKey) === 'completed';
}

// Enhanced course data with more courses
const additionalCourses = {
    'python-basics': {
        title: 'Python Programming Basics',
        description: 'Learn Python from scratch. Master variables, functions, loops, and object-oriented programming.',
        type: 'programming',
        difficulty: 'easy',
        duration: '6 weeks',
        rating: 4.7,
        weeks: [
            {
                title: 'Week 1: Python Fundamentals',
                topics: [
                    { title: 'Introduction to Python', description: 'Learn what Python is and how to set it up', content: 'Python is a high-level, interpreted programming language known for its simplicity and readability.' },
                    { title: 'Variables and Data Types', description: 'Understand Python variables and data types', content: 'Python has dynamic typing and supports various data types like strings, numbers, lists, and dictionaries.' },
                    { title: 'Basic Operations', description: 'Learn arithmetic and string operations', content: 'Python supports all basic arithmetic operations and has powerful string manipulation capabilities.' }
                ]
            }
        ]
    },
    'react-fundamentals': {
        title: 'React Fundamentals',
        description: 'Build modern web applications with React. Learn components, hooks, and state management.',
        type: 'programming',
        difficulty: 'medium',
        duration: '7 weeks',
        rating: 4.8,
        weeks: [
            {
                title: 'Week 1: React Basics',
                topics: [
                    { title: 'What is React?', description: 'Introduction to React library', content: 'React is a JavaScript library for building user interfaces, particularly web applications.' },
                    { title: 'Components', description: 'Learn about React components', content: 'Components are the building blocks of React applications. They are reusable pieces of UI.' },
                    { title: 'JSX', description: 'Understanding JSX syntax', content: 'JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript.' }
                ]
            }
        ]
    }
};

// Merge additional courses with existing course data
Object.assign(courseData, additionalCourses);

// Enhanced quiz data for new courses
const additionalQuizData = {
    'python-basics': [
        {
            question: 'What is the correct way to create a variable in Python?',
            options: ['var name = "John"', 'name = "John"', 'let name = "John"', 'const name = "John"'],
            correct: 1,
            explanation: 'In Python, you create variables by simply assigning values using the = operator. No declaration keywords are needed.'
        },
        {
            question: 'Which of the following is NOT a Python data type?',
            options: ['list', 'tuple', 'array', 'dictionary'],
            correct: 2,
            explanation: 'Python has lists, tuples, and dictionaries, but not arrays in the traditional sense (though NumPy provides arrays).'
        }
    ],
    'react-fundamentals': [
        {
            question: 'What is JSX?',
            options: ['A JavaScript framework', 'A syntax extension for JavaScript', 'A CSS preprocessor', 'A database query language'],
            correct: 1,
            explanation: 'JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files.'
        },
        {
            question: 'What is a React component?',
            options: ['A database table', 'A reusable piece of UI', 'A CSS class', 'A JavaScript function only'],
            correct: 1,
            explanation: 'A React component is a reusable piece of UI that can be composed together to build complex user interfaces.'
        }
    ],
    'css-styling': [
        {
            question: 'What does CSS stand for?',
            options: ['Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style Sheets', 'Colorful Style Sheets'],
            correct: 0,
            explanation: 'CSS stands for Cascading Style Sheets, which is used to style and layout web pages.'
        },
        {
            question: 'Which CSS property is used to change the text color?',
            options: ['text-color', 'color', 'font-color', 'text-style'],
            correct: 1,
            explanation: 'The "color" property is used to change the text color in CSS.'
        },
        {
            question: 'What is the correct way to apply CSS to an HTML element?',
            options: ['<style>color: red</style>', 'style="color: red"', '<css>color: red</css>', 'color="red"'],
            correct: 1,
            explanation: 'Inline CSS is applied using the style attribute with CSS properties inside quotes.'
        },
        {
            question: 'Which CSS property is used to change the background color?',
            options: ['bg-color', 'background-color', 'background', 'color-background'],
            correct: 1,
            explanation: 'The "background-color" property is used to change the background color of an element.'
        },
        {
            question: 'What is the CSS property for changing font size?',
            options: ['font-size', 'text-size', 'size', 'font-style'],
            correct: 0,
            explanation: 'The "font-size" property is used to change the size of text.'
        },
        {
            question: 'Which CSS property is used to add space between letters?',
            options: ['letter-spacing', 'word-spacing', 'text-spacing', 'character-spacing'],
            correct: 0,
            explanation: 'The "letter-spacing" property is used to add space between characters in text.'
        },
        {
            question: 'What does the CSS property "margin" do?',
            options: ['Adds space inside an element', 'Adds space outside an element', 'Changes text color', 'Creates borders'],
            correct: 1,
            explanation: 'Margin adds space outside an element, creating space between elements.'
        },
        {
            question: 'Which CSS property is used to create rounded corners?',
            options: ['border-radius', 'corner-radius', 'round-border', 'border-round'],
            correct: 0,
            explanation: 'The "border-radius" property is used to create rounded corners on elements.'
        },
        {
            question: 'What does the CSS property "padding" do?',
            options: ['Adds space outside an element', 'Adds space inside an element', 'Creates borders', 'Changes text size'],
            correct: 1,
            explanation: 'Padding adds space inside an element, between the content and the border.'
        },
        {
            question: 'Which CSS property is used to change text alignment?',
            options: ['text-align', 'align-text', 'text-position', 'alignment'],
            correct: 0,
            explanation: 'The "text-align" property is used to align text (left, center, right, justify).'
        },
        {
            question: 'What is the CSS property for adding shadows to text?',
            options: ['text-shadow', 'shadow-text', 'text-effect', 'shadow'],
            correct: 0,
            explanation: 'The "text-shadow" property is used to add shadow effects to text.'
        },
        {
            question: 'Which CSS property is used to make text bold?',
            options: ['font-weight', 'text-weight', 'bold', 'font-bold'],
            correct: 0,
            explanation: 'The "font-weight" property is used to make text bold or light.'
        },
        {
            question: 'What does the CSS property "display" do?',
            options: ['Changes text color', 'Controls how an element is displayed', 'Creates animations', 'Adds borders'],
            correct: 1,
            explanation: 'The "display" property controls how an element is displayed (block, inline, flex, etc.).'
        },
        {
            question: 'Which CSS property is used to create animations?',
            options: ['animation', 'animate', 'motion', 'transition'],
            correct: 0,
            explanation: 'The "animation" property is used to create animations in CSS.'
        },
        {
            question: 'What is the CSS property for changing font family?',
            options: ['font-family', 'text-family', 'font-type', 'family'],
            correct: 0,
            explanation: 'The "font-family" property is used to specify the font family for text.'
        },
        {
            question: 'Which CSS property is used to create gradients?',
            options: ['gradient', 'background-gradient', 'linear-gradient', 'color-gradient'],
            correct: 2,
            explanation: 'The "linear-gradient" function is used to create gradient backgrounds.'
        },
        {
            question: 'What does the CSS property "position" do?',
            options: ['Changes text size', 'Controls element positioning', 'Creates borders', 'Adds shadows'],
            correct: 1,
            explanation: 'The "position" property controls how an element is positioned (static, relative, absolute, fixed).'
        },
        {
            question: 'Which CSS property is used to add borders?',
            options: ['border', 'outline', 'frame', 'edge'],
            correct: 0,
            explanation: 'The "border" property is used to add borders around elements.'
        },
        {
            question: 'What is the CSS property for controlling element width?',
            options: ['width', 'size', 'dimension', 'length'],
            correct: 0,
            explanation: 'The "width" property is used to set the width of an element.'
        },
        {
            question: 'Which CSS property is used to control element height?',
            options: ['height', 'size', 'dimension', 'length'],
            correct: 0,
            explanation: 'The "height" property is used to set the height of an element.'
        },
        {
            question: 'What does the CSS property "opacity" do?',
            options: ['Changes text color', 'Controls element transparency', 'Creates shadows', 'Adds borders'],
            correct: 1,
            explanation: 'The "opacity" property controls the transparency of an element (0 = transparent, 1 = opaque).'
        },
        {
            question: 'Which CSS property is used to create hover effects?',
            options: ['hover', 'mouse-over', ':hover', 'interaction'],
            correct: 2,
            explanation: 'The ":hover" pseudo-class is used to create hover effects on elements.'
        },
        {
            question: 'What is the CSS property for controlling line height?',
            options: ['line-height', 'text-height', 'spacing', 'line-spacing'],
            correct: 0,
            explanation: 'The "line-height" property controls the height of text lines.'
        },
        {
            question: 'Which CSS property is used to create transitions?',
            options: ['transition', 'animate', 'motion', 'change'],
            correct: 0,
            explanation: 'The "transition" property is used to create smooth transitions between property changes.'
        },
        {
            question: 'What does the CSS property "z-index" do?',
            options: ['Changes text size', 'Controls stacking order', 'Creates borders', 'Adds shadows'],
            correct: 1,
            explanation: 'The "z-index" property controls the stacking order of positioned elements.'
        }
    ],
    'python-programming': [
        {
            question: 'Which of the following is NOT a Python data type?',
            options: ['list', 'tuple', 'array', 'dictionary'],
            correct: 2,
            explanation: 'Python has lists, tuples, and dictionaries, but not arrays in the traditional sense (though NumPy provides arrays).'
        },
        {
            question: 'What is the correct way to create a variable in Python?',
            options: ['var name = "John"', 'name = "John"', 'let name = "John"', 'const name = "John"'],
            correct: 1,
            explanation: 'In Python, you create variables by simply assigning values using the = operator. No declaration keywords are needed.'
        },
        {
            question: 'What will this code output: print(type(5))?',
            options: ['int', 'integer', 'number', 'float'],
            correct: 0,
            explanation: 'The type() function returns "int" for integer values in Python.'
        },
        {
            question: 'What is the correct way to create a list in Python?',
            options: ['list = []', 'list = {}', 'list = ()', 'list = <>'],
            correct: 0,
            explanation: 'Lists in Python are created using square brackets [].'
        },
        {
            question: 'What does the len() function do in Python?',
            options: ['Returns the length of a string or list', 'Returns the largest number', 'Returns the smallest number', 'Returns the sum'],
            correct: 0,
            explanation: 'The len() function returns the length (number of items) of a string, list, or other iterable.'
        },
        {
            question: 'What is the correct syntax for a for loop in Python?',
            options: ['for i in range(5):', 'for (i = 0; i < 5; i++)', 'for i in 5:', 'for i < 5:'],
            correct: 0,
            explanation: 'Python uses "for i in range(5):" syntax for loops, not the C-style syntax.'
        },
        {
            question: 'What does the append() method do?',
            options: ['Removes an item from a list', 'Adds an item to the end of a list', 'Sorts a list', 'Reverses a list'],
            correct: 1,
            explanation: 'The append() method adds an item to the end of a list.'
        },
        {
            question: 'What is the correct way to create a dictionary in Python?',
            options: ['dict = []', 'dict = {}', 'dict = ()', 'dict = <>'],
            correct: 1,
            explanation: 'Dictionaries in Python are created using curly braces {}.'
        },
        {
            question: 'What does the input() function do?',
            options: ['Outputs text', 'Gets user input', 'Creates a file', 'Opens a file'],
            correct: 1,
            explanation: 'The input() function gets user input from the keyboard.'
        },
        {
            question: 'What is the correct way to import a module in Python?',
            options: ['import module', 'include module', 'require module', 'load module'],
            correct: 0,
            explanation: 'Python uses "import module" to import modules.'
        },
        {
            question: 'What does the split() method do?',
            options: ['Combines strings', 'Splits a string into a list', 'Sorts a list', 'Reverses a string'],
            correct: 1,
            explanation: 'The split() method splits a string into a list of substrings.'
        },
        {
            question: 'What is the correct way to define a function in Python?',
            options: ['function name():', 'def name():', 'func name():', 'define name():'],
            correct: 1,
            explanation: 'Python uses "def" keyword to define functions.'
        },
        {
            question: 'What does the strip() method do?',
            options: ['Adds spaces', 'Removes leading and trailing whitespace', 'Splits strings', 'Combines strings'],
            correct: 1,
            explanation: 'The strip() method removes leading and trailing whitespace from a string.'
        },
        {
            question: 'What is the correct way to create a tuple in Python?',
            options: ['tuple = []', 'tuple = {}', 'tuple = ()', 'tuple = <>'],
            correct: 2,
            explanation: 'Tuples in Python are created using parentheses ().'
        },
        {
            question: 'What does the range() function do?',
            options: ['Creates a list of numbers', 'Returns a sequence of numbers', 'Sorts numbers', 'Reverses numbers'],
            correct: 1,
            explanation: 'The range() function returns a sequence of numbers, commonly used in for loops.'
        },
        {
            question: 'What is the correct way to check if a key exists in a dictionary?',
            options: ['if key in dict:', 'if dict.has_key(key):', 'if dict.contains(key):', 'if dict.exists(key):'],
            correct: 0,
            explanation: 'Use "if key in dict:" to check if a key exists in a dictionary.'
        },
        {
            question: 'What does the pop() method do?',
            options: ['Adds an item', 'Removes and returns an item', 'Sorts a list', 'Reverses a list'],
            correct: 1,
            explanation: 'The pop() method removes and returns an item from a list or dictionary.'
        },
        {
            question: 'What is the correct way to create a string in Python?',
            options: ['str = "hello"', 'str = \'hello\'', 'Both A and B', 'str = hello'],
            correct: 2,
            explanation: 'Strings can be created using either single or double quotes.'
        },
        {
            question: 'What does the join() method do?',
            options: ['Splits strings', 'Combines strings in a list', 'Sorts strings', 'Reverses strings'],
            correct: 1,
            explanation: 'The join() method combines strings in a list into a single string.'
        },
        {
            question: 'What is the correct way to handle exceptions in Python?',
            options: ['try: except:', 'try: catch:', 'try: handle:', 'try: error:'],
            correct: 0,
            explanation: 'Python uses "try: except:" for exception handling.'
        },
        {
            question: 'What does the sorted() function do?',
            options: ['Modifies the original list', 'Returns a new sorted list', 'Reverses a list', 'Removes duplicates'],
            correct: 1,
            explanation: 'The sorted() function returns a new sorted list without modifying the original.'
        },
        {
            question: 'What is the correct way to open a file in Python?',
            options: ['open("file.txt")', 'file.open("file.txt")', 'open_file("file.txt")', 'file("file.txt")'],
            correct: 0,
            explanation: 'Use the open() function to open files in Python.'
        },
        {
            question: 'What does the enumerate() function do?',
            options: ['Counts items', 'Returns index and value pairs', 'Sorts items', 'Reverses items'],
            correct: 1,
            explanation: 'The enumerate() function returns index and value pairs from an iterable.'
        },
        {
            question: 'What is the correct way to create a set in Python?',
            options: ['set = []', 'set = {}', 'set = set()', 'set = ()'],
            correct: 2,
            explanation: 'Sets in Python are created using set() function or curly braces {} for non-empty sets.'
        },
        {
            question: 'What does the zip() function do?',
            options: ['Compresses files', 'Combines multiple iterables', 'Sorts data', 'Reverses data'],
            correct: 1,
            explanation: 'The zip() function combines multiple iterables into tuples.'
        }
    ],
    'java-development': [
        {
            question: 'What is the main method signature in Java?',
            options: ['public static void main(String[] args)', 'public void main(String[] args)', 'static void main(String[] args)', 'public static main(String[] args)'],
            correct: 0,
            explanation: 'The correct main method signature in Java is "public static void main(String[] args)".'
        },
        {
            question: 'Which keyword is used to create a new object in Java?',
            options: ['new', 'create', 'make', 'object'],
            correct: 0,
            explanation: 'The "new" keyword is used to create new objects in Java.'
        },
        {
            question: 'What is the default value of an int variable in Java?',
            options: ['null', '0', 'undefined', '1'],
            correct: 1,
            explanation: 'The default value of an int variable in Java is 0.'
        }
    ],
    'cpp-programming': [
    {
        question: 'What is the correct way to include a header file in C++?',
        options: ['#include <iostream>', '#include "iostream"', 'include <iostream>', '#import <iostream>'],
        correct: 0,
        explanation: 'The correct way to include a header file in C++ is using #include with angle brackets for standard libraries.'
    },
    {
        question: 'Which operator is used for dynamic memory allocation in C++?',
        options: ['malloc', 'new', 'alloc', 'create'],
        correct: 1,
        explanation: 'The "new" operator is used for dynamic memory allocation in C++.'
    }
    ],
    'react-fundamentals': [
    {
        question: 'What is JSX in React?',
        options: ['A CSS preprocessor', 'A syntax extension for JavaScript', 'A database query language', 'A type of React component'],
        correct: 1,
        explanation: 'JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files.'
    },
    {
        question: 'What is a React component?',
        options: ['A database table', 'A reusable piece of UI', 'A CSS class', 'A JavaScript function only'],
        correct: 1,
        explanation: 'A React component is a reusable piece of UI that can be composed together to build complex user interfaces.'
    },
    {
        question: 'Which hook is used to manage state in functional components?',
        options: ['useEffect', 'useState', 'useContext', 'useReducer'],
        correct: 1,
        explanation: 'The useState hook is used to manage state in functional components.'
    }
   ],
       
    'nodejs-backend': [
        {
            question: 'What is Node.js?',
            options: ['A JavaScript framework', 'A JavaScript runtime', 'A database', 'A CSS preprocessor'],
            correct: 1,
            explanation: 'Node.js is a JavaScript runtime built on Chrome\'s V8 engine that allows you to run JavaScript on the server.'
        },
        {
            question: 'Which module is used for file system operations in Node.js?',
            options: ['file', 'fs', 'filesystem', 'path'],
            correct: 1,
            explanation: 'The "fs" module is used for file system operations in Node.js.'
        },
        {
            question: 'What does npm stand for?',
            options: ['Node Package Manager', 'New Package Manager', 'Node Program Manager', 'Network Package Manager'],
            correct: 0,
            explanation: 'npm stands for Node Package Manager, used for managing JavaScript packages.'
        }
    ],
    'english-mastery': [
        {
            question: 'Which sentence is grammatically correct?',
            options: ['I have went to the store', 'I have gone to the store', 'I have go to the store', 'I have going to the store'],
            correct: 1,
            explanation: 'The correct form is "I have gone to the store" using the past participle "gone" with the present perfect tense.'
        },
        {
            question: 'What is the plural of "child"?',
            options: ['childs', 'children', 'childes', 'child'],
            correct: 1,
            explanation: 'The plural of "child" is "children", which is an irregular plural form.'
        },
        {
            question: 'Which word is a synonym for "happy"?',
            options: ['sad', 'angry', 'joyful', 'tired'],
            correct: 2,
            explanation: '"Joyful" is a synonym for "happy", meaning feeling or expressing great pleasure and happiness.'
        }
    ],
    'french-language': [
        {
            question: 'How do you say "hello" in French?',
            options: ['bonsoir', 'bonjour', 'bonne nuit', 'au revoir'],
            correct: 1,
            explanation: '"Bonjour" means "hello" or "good morning" in French.'
        },
        {
            question: 'What is the French word for "thank you"?',
            options: ['merci', 'pardon', 'excusez-moi', 'de rien'],
            correct: 0,
            explanation: '"Merci" means "thank you" in French.'
        },
        {
            question: 'Which article is used with masculine nouns in French?',
            options: ['la', 'le', 'les', 'une'],
            correct: 1,
            explanation: '"Le" is the definite article used with masculine singular nouns in French.'
        }
    ],
    'spanish-language': [
        {
            question: 'How do you say "good morning" in Spanish?',
            options: ['buenas tardes', 'buenos días', 'buenas noches', 'hasta luego'],
            correct: 1,
            explanation: '"Buenos días" means "good morning" in Spanish.'
        },
        {
            question: 'What is the Spanish word for "water"?',
            options: ['agua', 'fuego', 'tierra', 'aire'],
            correct: 0,
            explanation: '"Agua" means "water" in Spanish.'
        },
        {
            question: 'Which verb means "to be" in Spanish?',
            options: ['tener', 'ser', 'hacer', 'ir'],
            correct: 1,
            explanation: '"Ser" means "to be" in Spanish, used for permanent characteristics.'
        }
    ],
    'german-language': [
        {
            question: 'How do you say "good day" in German?',
            options: ['guten Morgen', 'guten Tag', 'gute Nacht', 'auf Wiedersehen'],
            correct: 1,
            explanation: '"Guten Tag" means "good day" in German.'
        },
        {
            question: 'What is the German word for "house"?',
            options: ['Haus', 'Auto', 'Buch', 'Wasser'],
            correct: 0,
            explanation: '"Haus" means "house" in German.'
        },
        {
            question: 'Which article is used with feminine nouns in German?',
            options: ['der', 'die', 'das', 'ein'],
            correct: 1,
            explanation: '"Die" is the definite article used with feminine nouns in German.'
        }
    ],
    'japanese-language': [
        {
            question: 'How do you say "hello" in Japanese?',
            options: ['sayonara', 'konnichiwa', 'arigatou', 'sumimasen'],
            correct: 1,
            explanation: '"Konnichiwa" means "hello" in Japanese.'
        },
        {
            question: 'What does "arigatou" mean in Japanese?',
            options: ['hello', 'thank you', 'goodbye', 'excuse me'],
            correct: 1,
            explanation: '"Arigatou" means "thank you" in Japanese.'
        },
        {
            question: 'How many characters are in the hiragana alphabet?',
            options: ['26', '46', '52', '36'],
            correct: 1,
            explanation: 'The hiragana alphabet has 46 basic characters.'
        }
         
    ],
    'chinese-language': [
        {
            question: 'How do you say "hello" in Chinese?',
            options: ['zài jiàn', 'nǐ hǎo', 'xiè xie', 'bù kè qì'],
            correct: 1,
            explanation: '"Nǐ hǎo" means "hello" in Chinese.'
        },
        {
            question: 'How many tones are there in Mandarin Chinese?',
            options: ['3', '4', '5', '6'],
            correct: 1,
            explanation: 'Mandarin Chinese has 4 tones plus a neutral tone.'
        },
        {
            question: 'What does "xiè xie" mean in Chinese?',
            options: ['hello', 'thank you', 'goodbye', 'excuse me'],
            correct: 1,
            explanation: '"Xiè xie" means "thank you" in Chinese.'
        }
    ],
    'tamil-language': [
        {
            question: 'How do you say "hello" in Tamil?',
            options: ['vanakkam', 'nandri', 'kaalai vanakkam', 'poitu varen'],
            correct: 0,
            explanation: '"Vanakkam" means "hello" or "greetings" in Tamil.'
        },
        {
            question: 'What does "nandri" mean in Tamil?',
            options: ['hello', 'thank you', 'goodbye', 'excuse me'],
            correct: 1,
            explanation: '"Nandri" means "thank you" in Tamil.'
        },
        {
            question: 'How many characters are in the Tamil alphabet?',
            options: ['247', '26', '46', '52'],
            correct: 0,
            explanation: 'The Tamil alphabet has 247 characters including vowels, consonants, and compound letters.'
        },
        {
            question: 'How many characters are in the Tamil alphabet?',
            options: ['247', '26', '46', '52'],
            correct: 0,
            explanation: 'The Tamil alphabet has 247 characters including vowels, consonants, and compound letters.'
        }
    ],
    'hindi-language': [
        {
            question: 'How do you say "hello" in Hindi?',
            options: ['namaste', 'dhanyavaad', 'shubh prabhaat', 'alvida'],
            correct: 0,
            explanation: '"Namaste" means "hello" or "greetings" in Hindi.'
        },
        {
            question: 'What does "dhanyavaad" mean in Hindi?',
            options: ['hello', 'thank you', 'goodbye', 'excuse me'],
            correct: 1,
            explanation: '"Dhanyavaad" means "thank you" in Hindi.'
        },
        {
            question: 'Which script is used to write Hindi?',
            options: ['Latin', 'Devanagari', 'Arabic', 'Cyrillic'],
            correct: 1,
            explanation: 'Hindi is written using the Devanagari script.'
        }
    ]
};

// Merge additional quiz data
Object.assign(quizData, additionalQuizData);

// Utility function to get all available courses
function getAllCourses() {
    return Object.keys(courseData).map(courseId => ({
        id: courseId,
        ...courseData[courseId]
    }));
}

// Enhanced search functionality
function enhancedSearch(query) {
    const results = [];
    const searchQuery = query.toLowerCase();
    
    Object.keys(courseData).forEach(courseId => {
        const course = courseData[courseId];
        const searchableText = `${course.title} ${course.description} ${course.type} ${course.difficulty}`.toLowerCase();
        
        if (searchableText.includes(searchQuery)) {
            results.push({
                id: courseId,
                ...course,
                relevanceScore: calculateRelevanceScore(course, searchQuery)
            });
        }
    });
    
    return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
}

// Calculate relevance score for search results
function calculateRelevanceScore(course, query) {
    let score = 0;
    const queryWords = query.split(' ');
    
    queryWords.forEach(word => {
        if (course.title.toLowerCase().includes(word)) score += 3;
        if (course.description.toLowerCase().includes(word)) score += 2;
        if (course.type.toLowerCase().includes(word)) score += 1;
        if (course.difficulty.toLowerCase().includes(word)) score += 1;
    });
    
    return score;
}

// Advanced features and utilities

// Local storage management
function clearAllData() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userProgress');
    localStorage.removeItem('achievements');
    localStorage.removeItem('theme');
    
    // Clear all course progress
    Object.keys(courseData).forEach(courseId => {
        const course = courseData[courseId];
        course.weeks.forEach((week, weekIndex) => {
            week.topics.forEach((_, topicIndex) => {
                const progressKey = `${courseId}_week${weekIndex}_topic${topicIndex}`;
                localStorage.removeItem(progressKey);
            });
        });
    });
    
    showToast('All data cleared successfully', 'info');
    location.reload();
}

// Export user data
function exportUserData() {
    const userData = {
        user: currentUser,
        progress: userProgress,
        achievements: achievements,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(userData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `learnhub-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showToast('User data exported successfully', 'success');
}

// Import user data
function importUserData(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (data.user) {
                currentUser = data.user;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
            }
            
            if (data.progress) {
                userProgress = data.progress;
                localStorage.setItem('userProgress', JSON.stringify(userProgress));
            }
            
            if (data.achievements) {
                achievements = data.achievements;
                localStorage.setItem('achievements', JSON.stringify(achievements));
            }
            
            updateUserInterface();
            showToast('User data imported successfully', 'success');
        } catch (error) {
            showToast('Error importing data: Invalid file format', 'error');
        }
    };
    reader.readAsText(file);
}

// Statistics and analytics
function getUserStatistics() {
    const stats = {
        totalCourses: Object.keys(courseData).length,
        completedCourses: 0,
        totalTopics: 0,
        completedTopics: 0,
        totalStudyTime: 0,
        achievements: achievements.length,
        streak: 0
    };
    
    Object.keys(courseData).forEach(courseId => {
        const course = courseData[courseId];
        const courseProgress = getCourseProgress(courseId);
        
        stats.totalTopics += course.weeks.reduce((sum, week) => sum + week.topics.length, 0);
        stats.completedTopics += Math.round((courseProgress / 100) * stats.totalTopics);
        
        if (courseProgress === 100) {
            stats.completedCourses++;
        }
    });
    
    return stats;
}

// Display statistics
function displayUserStatistics() {
    const stats = getUserStatistics();
    const statsContainer = document.getElementById('statsContainer');
    
    if (!statsContainer) return;
    
    statsContainer.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <h3>${stats.completedCourses}</h3>
                <p>Courses Completed</p>
            </div>
            <div class="stat-card">
                <h3>${stats.completedTopics}</h3>
                <p>Topics Completed</p>
            </div>
            <div class="stat-card">
                <h3>${stats.achievements}</h3>
                <p>Achievements Unlocked</p>
            </div>
            <div class="stat-card">
                <h3>${stats.streak}</h3>
                <p>Day Streak</p>
            </div>
        </div>
    `;
}

// Keyboard shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.show');
            if (openModal) {
                hideModal(openModal.id);
            }
        }
        
        // Ctrl/Cmd + D for dashboard
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        }
    });
}

// Initialize keyboard shortcuts
setupKeyboardShortcuts();

// Performance monitoring
function trackPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
}

// Initialize performance tracking
trackPerformance();

// Error handling and logging
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    showToast('An error occurred. Please refresh the page.', 'error');
});

// Unhandled promise rejection handling
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
    showToast('An error occurred. Please try again.', 'error');
});

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for global access
window.LearnHub = {
    navigateToCourses,
    navigateToCourse,
    navigateToResumeAnalyzer,
    testLoginButton,
    getAllCourses,
    enhancedSearch,
    getCourseProgress,
    showToast,
    toggleTheme,
    clearAllData,
    exportUserData,
    importUserData,
    getUserStatistics,
    displayUserStatistics
};

// Check topic achievements
function checkTopicAchievements(courseId) {
    const course = courseData[courseId];
    if (!course) return;
    
    const totalTopics = course.weeks.reduce((sum, week) => sum + week.topics.length, 0);
    const completedTopics = userData.courseProgress[courseId]?.completedTopics?.length || 0;
    
    // First topic achievement
    if (completedTopics === 1) {
        awardAchievement(`first_topic_${courseId}`, `First Step in ${course.title}`, `Completed your first topic in ${course.title}!`);
    }
    
    // Halfway achievement
    if (completedTopics === Math.ceil(totalTopics / 2)) {
        awardAchievement(`halfway_${courseId}`, `Halfway Through ${course.title}`, `You're halfway through ${course.title}!`);
    }
}

// Auto-enroll user in course when accessing
function autoEnrollInCourse(courseId) {
    if (!userData.enrolledCourses.includes(courseId)) {
        enrollInCourse(courseId);
        showToast(`Enrolled in ${courseData[courseId]?.title || 'course'}!`, 'success');
    }
}

// Download certificate
function downloadCertificate(certificateId) {
    const certificate = userData.certificates.find(cert => cert.id === certificateId);
    if (certificate) {
        // Create a simple certificate download
        const certificateData = {
            courseName: certificate.courseName,
            studentName: currentUser?.username || 'Student',
            earnedDate: certificate.earnedDate,
            score: certificate.score
        };
        
        // Create downloadable content
        const certificateContent = `
Certificate of Completion

This certifies that
${certificateData.studentName}
has successfully completed
${certificateData.courseName}
with a score of ${certificateData.score}%

Earned on: ${new Date(certificateData.earnedDate).toLocaleDateString()}

SkillNEST Team
        `;
        
        // Create and download file
        const blob = new Blob([certificateContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${certificate.courseName}_Certificate.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showToast('Certificate downloaded!', 'success');
    }
}

// Show achievement detail
function showAchievementDetail(achievementId) {
    const achievement = userData.achievements.find(a => a.id === achievementId);
    if (achievement) {
        const modal = document.getElementById('achievementDetailModal');
        const title = document.getElementById('achievementDetailTitle');
        const description = document.getElementById('achievementDetailDescription');
        const date = document.getElementById('achievementDetailDate');
        
        if (title) title.textContent = achievement.title;
        if (description) description.textContent = achievement.description;
        if (date) date.textContent = `Earned on: ${new Date(achievement.earnedDate).toLocaleDateString()}`;
        
        showModal('achievementDetailModal');
    }
}

// Final initialization
console.log('LearnHub JavaScript loaded successfully!');
console.log('Available courses:', Object.keys(courseData).length);
console.log('Available functions:', Object.keys(window.LearnHub));  