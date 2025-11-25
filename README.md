# RateX 3D - Decentralized Trading Protocol

This project is a Next.js-based web application for RateX 3D, a decentralized protocol for trading leveraged synthetic assets. The application is designed to be secure, performant, and modern, providing users with a comprehensive interface to interact with the protocol.

## Project Structure

The project follows a standard Next.js App Router structure. Here is an overview of the key directories:

- **`/src/app`**: Contains the core application logic, including pages, layouts, and global styles.
  - **`page.tsx`**: The main entry point and homepage of the application.
  - **`layout.tsx`**: The root layout that wraps all pages.
  - **`globals.css`**: Global stylesheet, including Tailwind CSS directives and CSS variables for theming.
- **`/src/components`**: Contains all the React components used in the application.
  - **`/layout`**: Components related to the overall page structure, like `Header` and `Footer`.
  - **`/sections`**: Components that make up the different sections of the homepage (e.g., `Hero`, `About`, `Services`).
  - **`/shared`**: Reusable components shared across multiple parts of the application (e.g., `Logo`, `TradingSimulator`).
  - **`/ui`**: Auto-generated UI components from `shadcn/ui`, such as `Button`, `Card`, and `Input`.
- **`/src/hooks`**: Contains custom React hooks, like `use-toast` for notifications.
- **`/src/lib`**: Contains utility functions and constants.
  - **`utils.ts`**: Utility functions, including `cn` for merging Tailwind classes.
  - **`constants.ts`**: Application-wide constants, such as navigation links.
- **`/public`**: Static assets that are served directly.
- **`tailwind.config.ts`**: Configuration file for Tailwind CSS.
- **`next.config.ts`**: Configuration file for Next.js.
- **`package.json`**: Lists project dependencies and scripts.

## Tools and Frameworks

This project is built with a modern, robust tech stack:

- **[Next.js](https://nextjs.org/)**: A React framework for building server-rendered and static web applications. We use the App Router for improved routing and layout management.
- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that enhances code quality and maintainability.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[shadcn/ui](https://ui.shadcn.com/)**: A collection of beautifully designed, reusable components built with Radix UI and Tailwind CSS.
- **[Lucide React](https://lucide.dev/)**: A library of simply beautiful and consistent icons.
- **[Recharts](https://recharts.org/)**: A composable charting library built on React components.

## Local Development

To run the project locally, follow these steps:

1.  **Install Dependencies**:
    Make sure you have Node.js and npm installed. Then, install the project dependencies by running the following command in your terminal:

    ```bash
    npm install
    ```

2.  **Run the Development Server**:
    Once the dependencies are installed, you can start the local development server:

    ```bash
    npm run dev
    ```

    This command starts the Next.js development server, typically on `http://localhost:9002`. The application will automatically reload when you make changes to the code.

3.  **Build for Production**:
    To create a production-ready build of the application, run:

    ```bash
    npm run build
    ```

    This will compile and optimize the application for deployment.

4.  **Start the Production Server**:
    After building, you can start a production server to preview the optimized application:
    ```bash
    npm run start
    ```
