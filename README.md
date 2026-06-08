# Window Size Hook

This project is a small React app that uses a custom `useWindowSize` hook to track browser width and height. The page shows a simple streaming-style layout that switches between mobile and desktop views at `768px`.

## Run the project

```bash
npm install
npm run dev
```

## Project note

The `useWindowSize` hook uses React state and `useEffect` to listen for browser resize events and clean up the event listener when the component unmounts.
