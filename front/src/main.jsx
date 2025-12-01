<link src = "./main.css" rel="stylesheet"></link>
import './main.css';
import "tailwindcss";
function Main() {
  return (
    <div className=' bg-gray-100 min-h-screen flex flex-col items-center justify-center'>
      <h1>Main Application</h1>
      <inputBar />
    </div>
  );
}   

export default Main;