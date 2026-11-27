const alerts=[

"High Ice Confidence Region Detected",

"Landing Zone LZ-07 Recommended",

"Terrain Hazard Level Low",

"Mission Success Probability 96%"

];

export default function AlertPanel(){

return(

<div className="bg-[#101B33] rounded-xl p-5">

<h2 className="text-xl font-bold mb-5">

AI Alerts

</h2>

{

alerts.map((item,index)=>(

<div

key={index}

className="mb-3 p-3 rounded-lg bg-[#0B1225]">

{item}

</div>

))

}

</div>

)

}