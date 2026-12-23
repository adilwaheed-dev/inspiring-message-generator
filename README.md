# Mixed Messages - Inspitational Message Generator

A vanilla JavaScript program that generates a random inspirational message each time it runs.

## Overview:

Mixed Messages is a command-line message generator built with JavaScript and Node.js.

The program combines three randomly selected components to create an inspirational message:

- Opening Statement: A randomly selected introductory phrase.
- Inspirational Quote: A randomly selected quote, including its author's name.
- Actionable Advice: A randmoly selected suggestion encouraging personal growth and positive action.

Each generated message offers a different combination of inspiration, wisdom, and practical advice.

## Features

- Generates randomized inspirational messages.
- Displays quote attribution alongside the quotation.
- Combines three independent message components.
- Uses reusable functions for random selection.
- Runs locally through Node.js without external dependencies.

## Technologies Used

- JavaScript (Vanilla JS)
- Node.js
- Node.js File System (node:fs)
- JSON

## How it works:

1) The program reads the local quotes.json file using Node.js's File System module.
2) JSON.parse() converts the JSON data into a JavaScript array.
3) A reusable random-index function selects an element from each message collection.
4) The selected components are combined using JavaScript template literals.
5) The generated message is displayed in the terminal.

## Quote Dataset & Attribution:

The inspirational quote collection used in this project is sourced from:

dwyl/quotes – GitHub

The dataset contains quotations with author information. This project uses the author and text properties to generate messages.

The original repository identifies its licence as GPL-2.0. Please refer to its LICENSE and repository documentation for the applicable terms.

The quote collection is included for educational purposes, and credit belongs to its original contributors.