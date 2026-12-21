# ClearCut, Background Remover

A responsive background-removal website built with Vite and `@imgly/background-removal`. Images are processed in the visitor's browser, and the result can be downloaded as a transparent PNG.

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS).
2. Open a terminal in this project folder.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL shown in the terminal.

## Publish on GitHub Pages

1. Push the project files to the `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. The included workflow builds and deploys the site. After it finishes, the live URL appears in **Settings → Pages**.

## Notes

- The first background-removal run may take longer because the AI model needs to load.
- A working internet connection is needed to load the model assets.
- This project accepts JPG, PNG, and WEBP images up to 15 MB.
- Processing happens in the browser. The project does not send uploaded images to your own server.
- The AI package and its model assets are subject to their own license and hosting terms. Review the package documentation before commercial use.