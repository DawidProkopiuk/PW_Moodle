# Playwright TypeScript E2E Moodle Test Project

## Introduction

This project is a Playwright automation test written in TypeScript. It focuses on handling operations specific to Moodle platform.

## Project Overview

The main objective of this project is to make sure that course editing functionality works correctly on a Moodle-based production environment.

## Technologies Used

Playwright

TypeScript

## Setup Instructions

npm install

## Running Tests

npx playwright test

## Test Cases

### Test Case 1: Validation of course editing features.

Log in to the website.

Go to the course management page: '/course/management.php'.

Pick a random course from "Category 1" (currently courses 1 to 10, but the list may change).

Open the course page (i.e., '/course/view.php?id=7').

Turn edit mode on.

Add an activity or resource to any section.

Add a "Text and media area" with any content.

Confirm the new "Text and media area" appears in the course content.

Clean up - delete the "Text and media area" you just added.

## Additional Notes

The file '.env.template' should be renamed to '.env'.

This repository has been sanitized for public portfolio purposes. All company-specific URLs, branding, and credentials have been removed or replaced with environment variables to comply with privacy requirements.

