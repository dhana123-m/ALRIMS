const data=[

{

mission:"CH-2",

region:"South Pole",

date:"2026-07-01",

status:"Completed"

},

{

mission:"ALRIMS Simulation",

region:"PSR-12",

date:"2026-07-03",

status:"Running"

}

];

export default function RecentMissionTable(){

return(

<div className="bg-[#101B33] rounded-xl p-5">

<h2 className="text-xl font-bold mb-5">

Recent Missions

</h2>

<table className="w-full">

<thead>

<tr className="text-left">

<th>Mission</th>

<th>Region</th>

<th>Date</th>

<th>Status</th>

</tr>

</thead>

<tbody>

{

data.map((item,index)=>(

<tr
key={index}
className="border-t border-slate-700">

<td className="py-4">

{item.mission}

</td>

<td>

{item.region}

</td>

<td>

{item.date}

</td>

<td className="text-green-400">

{item.status}

</td>

</tr>

))

}

</tbody>

</table>

</div>

)

}