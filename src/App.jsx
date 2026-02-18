import Card1 from "./assets/CARD1.svg";
import Card2 from "./assets/CARD2.svg";
import Card3 from "./assets/CARD3.svg";
import Card4 from "./assets/CARD4.svg";
import Card6 from "./assets/CARD6.svg";
import { Clock } from "lucide-react";
import { Star } from "lucide-react";
import { MapPin } from "lucide-react";

const StarRating = () => (
  <div className="flex gap-2">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star key={i} className="w-2 h-2 fill-white text-white" />
    ))}
  </div>
);

const PinIcon = () => (
  <MapPin className="w-3 h-3 inline-block mr-1 text-gray-600" />
);


function App() {
  return (
    <div className="w-full bg-gray-100 p-4 font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_420px_1fr] gap-2 max-w-[1600px] mx-auto">

        {/* ───────── COLUMN 1 ───────── */}
        <div className="flex flex-col gap-2">

          {/* Customer Priority */}
          <div className="bg-white rounded-2xl pt-5 relative overflow-hidden px-5 shadow-sm flex-1 min-h-[220px]">
            <h3 className="font-bold text-lg text-gray-900 mb-1">
              Customer Priority
            </h3>
            <p className="text-gray-400 text-xs w-60 uppercase tracking-wide leading-relaxed">
               CHOOSE THE RIGHT GARAGE FOR JUST ACCORDING TO YOUR NEED WETHER ITS DISTANCE, SERVICES & PRICES </p>
<img
  src={Card1}
  alt="Customer Priority"
  className="absolute -bottom-22 left-1/2 -translate-x-1/2 h-50 object-contain"
/>

          </div>

          {/* Security & Data Privacy */}
         
          <div className="bg-white rounded-2xl p-5 shadow-sm flex-1">
             <img
              src={Card2}
              alt="Security"
              className="h-35 mx-auto mt-4 opacity-70 object-contain"
            />
            <h3 className="font-bold text-lg text-gray-900 mb-1">
              Security & Data Privacy
            </h3>
            <p className="text-gray-400 text-xs w-60 uppercase tracking-wide leading-relaxed">
              Verified garages and vetted professionals for full protection
            </p>
          </div>

          {/* Zero Hassle */}
          <div className="bg-white rounded-2xl p-5 shadow-sm ">
            <h3 className="font-bold text-lg text-gray-900 mb-1">
              Zero Hassle
            </h3>
            <p className="text-gray-400 text-xs w-60 uppercase tracking-wide leading-relaxed mb-3">
             choose the right garage for just according to your need wether its distance, services & prices
            </p>

<div className="relative">
  <img src={Card3} alt="Map" className="w-full max-w-md h-auto object-contain" />
  
</div>

      <div className="absolute-left text-center">
              <span className="text-3xl font-bold text-gray-900">
                2000+
              </span>
              <p className="text-xs text-gray-400 uppercase tracking-widest">
                Garages
              </p>
            </div>
          </div>
        </div>

        {/* ───────── COLUMN 2 ───────── */}
        <div className="flex flex-col w-full xl:w-105 gap-2">

          {/* Super Fast */}
          <div className="bg-white rounded-2xl p-5 h-100 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-1">
              Super Fast
            </h2>

            <img
              src={Card4}
              alt="Speedometer"
              className="h-40 w-full max-w-[320px] mx-auto object-contain"/>
                         

           <p className="text-center text-gray-400 text-xs uppercase tracking-widest mt-3">
              Get quotes in
            </p>
            <p className="text-center text-3xl font-bold text-gray-900">
              15 mins
            </p></div>
         
          

         {/* Orange Hero */}
<div className="bg-[#ea723f] rounded-2xl h-5 pt-5 pb-10 pl-5 shadow-md overflow-hidden flex flex-col flex-1">
   <div className="ml-15 mt-16">
       <StarRating />
        </div>
  
  
  {/* Stacked Cards Container */}
  <div className="relative mt-5 ml-4 sm:ml-12 w-full" style={{ height: '170px' }}>
    {/* Card 3 - bottom (most behind, peeking) */}
    <div className="absolute bottom-4 left-8 right-4 bg-[#f2c4b0] rounded-xl p-4 shadow-sm opacity-60" style={{ zIndex: 1 }}>
      <div className="flex items-center text-[#c97a5e] text-xs opacity-50">
        <PinIcon /> 10 MI
      </div>
    </div>

    {/* Card 2 - middle */}
    <div className="absolute bottom-12 left-4 right-2 bg-[#f5f5f5] rounded-xl p-4 shadow-sm" style={{ zIndex: 2 }}>
      <div className="flex items-center text-gray-500 text-xs">
        <PinIcon /> 10 MI
      </div>
    </div>

    {/* Card 1 - top (foreground) */}
    <div className="absolute bottom-20 left-0 right-0 bg-white rounded-xl p-4 shadow-sm" style={{ zIndex: 3 }}>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gray-900 flex items-center justify-center text-white text-xs font-bold">
          RM
        </div>
        <div>
          <p className="font-bold text-gray-900 text-sm">Rapid Maintenance</p>
          <div className="flex items-center gap-3 text-gray-500 text-xs">
            <span>£ 275</span>
            <span className="flex items-center">
             <Clock className="w-4 h-3 mr-1 text-gray-500" /> 2 DAYS
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="flex items-center text-gray-500 text-xs">
          <PinIcon /> 8 MI
        </div>
      </div>
    </div>
  </div>

  <div className="mt-auto text-center pt-4">
    <h2 className="text-2xl font-bold  text-white">Vetted Garages</h2>
    <p className="text-xs text-orange-200 uppercase tracking-widest mt-1">
      Verified garages and vetted garages for 100% customer satisfaction
    </p>
  </div>
</div>
</div>
        
        

        {/* ───────── COLUMN 3 ───────── */}
        <div className="flex flex-col gap-2 md:col-span-2 xl:col-span-1">

          {/* 4 Easy Steps */}
          <div className="bg-white rounded-2xl p-5 h-64 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">
                  4 Easy Steps
                </h3>
                <p className="text-gray-400 text-xs uppercase w-60 tracking-wide leading-relaxed">
                        choose the right garage for just according to your need whether its distance services and prices  </p>
              </div>

              <div className="w-50 h-59 mb-7">
                <img
                  src={Card6}
                  alt="Card Visual"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* ── CARD 7: Ease of Use ── */}
          <div className="bg-white rounded-2xl p-5 shadow-sm flex-1">
            <h3 className="font-bold text-lg text-gray-900 mb-1">
              Ease of Use
            </h3>
            <p className="text-gray-400 text-xs uppercase w-60 tracking-wide leading-relaxed mb-3">
              Choose the right garage for just according to your need wether its distance, services & prices
            </p>

            {/* Placeholder visual: grey area + orange block */}
            <div className="relative mt-2 h-60 w-full max-w-[320px] absolute -bottom-5 mx-auto rounded-xl bg-gray-100 overflow-hidden">
              {/* Grey placeholder blocks */}
              <div className="absolute left-3 top-3 bottom-3 h-30 w-30 bg-[#FFFF] rounded-xl" />
              <div className="absolute bottom-3 h-20 w-75  ml-2 bg-[#FFFF] rounded-xl" />
              {/* Orange rectangle block */}
              <div className="absolute right-3 top-3 bottom-3 h-30 w-42 bg-[#ea723f] rounded-xl" />
            </div>
          </div>

       {/* ── CARD 8: Quick Support ── */}
<div className="bg-white rounded-2xl pl-5 pt-5 pr-5 shadow-sm flex-1">
  <div className="flex gap-3">
    
    {/* Main content */}
    <div className="flex-1">
      <h3 className="font-bold text-lg text-gray-900 mb-1">
        Quick Support
      </h3>
      <p className="text-gray-400 text-xs uppercase w-60 tracking-wide leading-relaxed mb-3">
        Choose the right garage for just according to your need wether its distance, services & prices
      </p>

      {/* Chat UI */}
      <div className="space-y-2 mt-2">
        <div className="flex justify-end">
          <div className="bg-gray-100 h-10 rounded-2xl mt-15 rounded-tr-sm px-3 py-1.5 text-xs text-gray-500 uppercase tracking-wide max-w-[70%]">
            Hey I need help
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-[#ea723f] rounded-2xl  h-20 rounded-tl-sm px-3 mb-5 py-1.5 text-xs text-white uppercase tracking-wide max-w-[50%] leading-relaxed">
            Hey! We are here to help tell us your problem
          </div>
        </div>
      </div>
    </div>

    {/* Orange line + arrow accent */}
    <div className="flex flex-col items-center relative" style={{ width: '20px' }}>
      
      {/* Full orange vertical line */}
      <div className="w-[7px] h-90 bg-[#ea723f]" />

      {/* navigation arrow overlaid on line */}
      <div className="absolute top-1/3 -translate-y-1/2 left-1/2 -translate-x-1/2 w-7 h-7 bg-white rounded-full shadow-md flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#ea723f]" fill="currentColor">
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
        </svg>
      </div>

    </div>

  </div>
</div>

        </div>

      </div>
    </div>
  );
}

export default App;