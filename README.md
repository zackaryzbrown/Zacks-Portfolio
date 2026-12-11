<h1 align ="center" >Zackary Brown | Portfolio</h1>

<h5  align ="center"> 
Frontend engineer portfolio showcasing web applications built with React and modern frontend tooling.
</h5>

<br/>

- [Configuration and Setup](#configuration-and-setup)
- [Key Features](#key-features)
- [Technologies used](#technologies-used)
- [📸 Screenshots](#screenshots)
- [Author](#author)
- [License](#license)

## Configuration and Setup

In order to run this project locally, simply fork and clone the repository or download as zip and unzip on your machine.

- Open the project in your prefered code editor.

In the first terminal

```bash
$ npm install
$ npm run dev
```

For a production build:

```bash
$ npm run build
```

To run the test suite:

```bash
$ npm test
```

Use Node.js 20.19+, 22.12+, or a supported newer LTS release. To run the
browser regression tests (navigation focus, mobile menu, carousel, layout, and
sharing metadata):

```bash
npx playwright install chromium
npm run test:e2e
```

If Chrome is already installed, `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`
uses it instead. Browser tests run against a local production preview and do
not submit contact messages.

Production builds include HTML metadata for each public route, project-specific
social previews, a shared 1200 × 630 preview image, and `sitemap.xml`. This lets
link-preview crawlers read page details without running JavaScript. React also
updates metadata during client-side navigation.

## Key Features

- Home
- About
- Projects
- Resume
- Contact
- Testimonials

<br/>

## Technologies used

This project was created using the following technologies.

- [React js ](https://www.npmjs.com/package/react) - JavaScript library that is used for building user interfaces specifically for single-page applications
- [react-router-dom](https://www.npmjs.com/package/react-router-dom) - To handle routing
- [Css](https://developer.mozilla.org/en-US/docs/Web/CSS) - For User Interface
- [React icons](https://react-icons.github.io/react-icons/) -
  Small library that helps you add icons to your react apps.
- [Tailwind CSS](https://tailwindcss.com/) - For User Interface
- [React Hooks ](https://reactjs.org/docs/hooks-intro.html) - For managing and centralizing application state
- [daisyUI ](https://daisyui.com/docs/changelog/) - For User Interface
- [Vite](https://vite.dev/) - For local development, production builds, and the test toolchain foundation

## Environment Variables

The contact form expects the following Web3Forms variable:

```bash
VITE_WEB3FORMS_ACCESS_KEY=
```

## Author

- Github: [zackaryzbrown](https://github.com/zackaryzbrown)
- Linkedin: [zackaryzbrown](https://www.linkedin.com/in/zackaryzbrown)
- Email: [zackaryzbrown@gmail.com](mailto:zackaryzbrown@gmail.com)

## License

MIT License

Copyright (c) 2025 Zackary Brown

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
