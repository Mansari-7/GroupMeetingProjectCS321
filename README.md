# Study Session Finder

The system displays a list of relevant study session results and then the user can manually join that study session.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Demo

<img src="./demo.gif" width="700" height="1000" alt="demo">

## Getting Started

### Installation

**1. Install Node.js**

This will allow us to run any command involving the **npm** keyword.
To verify you have node.js installed, run the following command:
```bash
node -v
npm -v
```

If you do not have node.js installed, you can either:
- Download Node.js directly from: https://nodejs.org.
- Use a software management tool, such as Chocolatey for Windows or Brew for MacOS, and running one of the following commands:
```bash
choco install node # This is for Windows
brew install node # This is for MacOS
```

**2. Install Ollama**

Ollama is a local AI API, which we used in our project. Ollama allows you to access the responses from the AI, which is required for this project to compile. To verify you have Ollama installed, run the following command:
```bash
ollama --version
```
For an additional sanity check, go to http://127.0.0.1:11434/ and the website should show text that "Ollama is running."

If you do not have Ollama installed, you can either:
- Download Ollama manually from: https://ollama.com/download.
- Use a software management tool, such as Chocolatey for Windows or Brew for MacOS, and running one of the following commands:
```bash
choco install ollama # This is for Windows
brew install ollama # This is for MacOS
```
- Use docker, and run a docker command to avoid the normal installer

We will need to use a certain Ollama model in our project, which is qwen3:4b-instruct. Run the following command:
```bash
ollama pull qwen3:4b-instruct
```

**2. Clone this repository**

Run the following command to clone the repository on your local computer:
```bash
git clone https://github.com/Mansari-7/GroupMeetingProjectCS321.git
```
### Running the project

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
