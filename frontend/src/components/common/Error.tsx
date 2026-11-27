interface Props{
    message:string;
}

export default function Error({message}:Props){

return(

<div className="bg-red-500/20 border border-red-500 rounded-xl p-6">

<h2 className="text-red-400">

{message}

</h2>

</div>

)

}