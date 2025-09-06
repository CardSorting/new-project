import React from 'react';

const messages = [
    "Tuning the quantum strings...",
    "Harmonizing the digital frequencies...",
    "Composing a new masterpiece...",
    "Polishing the brass pixels...",
    "Asking the AI muse for inspiration...",
];

const Loader: React.FC = () => {
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setMessage(messages[Math.floor(Math.random() * messages.length)]);
        }, 2000);
        return () => clearInterval(interval);
    }, []);


  return (
    <div className="text-center my-8 p-4">
      <div className="flex justify-center items-center space-x-2">
         <div className="w-4 h-4 rounded-full bg-teal-400 animate-pulse [animation-delay:-0.3s]"></div>
	        <div className="w-4 h-4 rounded-full bg-teal-400 animate-pulse [animation-delay:-0.15s]"></div>
	        <div className="w-4 h-4 rounded-full bg-teal-400 animate-pulse"></div>
      </div>
      <p className="mt-4 text-slate-400 transition-opacity duration-500">{message}</p>
    </div>
  );
};

export default Loader;