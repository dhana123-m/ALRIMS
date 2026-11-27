import Plot from "react-plotly.js";

export default function MissionChart(){

return(

<Plot

data={[

{

x:["Ice","Hazard","Safety","Success"],

y:[92,18,96,95],

type:"bar"

}

]}

layout={

{

paper_bgcolor:"#101B33",

plot_bgcolor:"#101B33",

font:{color:"white"},

title:"Mission Analytics"

}

}

/>

)

}