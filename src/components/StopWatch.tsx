import { CirclePause, Play, TimerReset } from "lucide-react";
import { useState } from "react";

const StopWatch = () => {
  const [hour, setHour] = useState<number>(0);
  const [minute, setMinute] = useState<number>(0);
  const [second, setSecond] = useState<number>(0);
  const [timerInterval, setTimerInterval] = useState<number | null>(null);
  const [change, setChange] = useState<boolean>(true);

  const handleStart = () => {
    if (timerInterval !== null) return;
    const timer = setInterval(() => {
      setSecond((prev) => {
        if (prev === 59) {
          setMinute((prev) => {
            if (prev === 59) {
              setHour((prev) => prev + 1);
            }
            return prev + 1;
          });
          return 0;
        }

        return prev + 1;
      });
    }, 1000);
    setTimerInterval(timer);
  };

  const handleStop = () => {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
      setTimerInterval(null);
    }
  };

  const handleReset = () => {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
      setTimerInterval(null);
    }
    setHour(0);
    setMinute(0);
    setSecond(0);
    setChange(true);
  };

  return (
    <>
      <div
        className={`m-0 p-0 w-[100vw] h-[100vh] ${
          change ? "bg-blue-50" : "bg-pink-50"
        }`}
      >
        <h1 className="text-center pt-20 text-4xl font-bold text-pink-900">
          STOP WATCH
        </h1>
        <div className=" m-auto text-center text-5xl text-pink-800   mt-7  border-4 border-pink-700 flex w-[300px] h-[300px] rounded-full items-center justify-center">
          <div>{hour < 10 ? `0${hour}` : hour} :</div> &nbsp;
          <div>{minute < 10 ? `0${minute}` : minute} :</div> &nbsp;
          <div>{second < 10 ? `0${second}` : second}</div>
        </div>
        <div className={`w-[220px]  m-auto flex  mt-10 justify-evenly `}>
          <button onClick={() => setChange((prev) => !prev)}>
            {change ? (
              <button
                onClick={handleStart}
                className={`bg-sky-400 p-3 flex items-center justify-center rounded-full hover:bg-sky-500 hover:shadow-md hover:shadow-sky-400 focus:ring-2 focus:outline-none focus:ring-white `}
              >
                <Play className="text-white size-8 " />
              </button>
            ) : (
              <button className="bg-sky-400 p-3 flex items-center justify-center rounded-full hover:bg-sky-500 hover:shadow-md hover:shadow-sky-400 focus:ring-2 focus:outline-none focus:ring-white">
                <CirclePause
                  className="text-white size-8"
                  onClick={handleStop}
                />
              </button>
            )}
          </button>

          <button
            onClick={handleReset}
            className={`bg-red-400 p-3 flex items-center justify-center rounded-full hover:bg-red-500 hover:shadow-md hover:shadow-red-400 focus:ring-2 focus:outline-none focus:ring-white  ${
              (change && hour !== 0) || minute !== 0 || second !== 0
                ? "block"
                : "hidden"
            } `}
          >
            <TimerReset className="text-white size-8 " />
          </button>
        </div>
      </div>
    </>
  );
};

export default StopWatch;
