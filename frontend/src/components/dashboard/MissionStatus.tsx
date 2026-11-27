const items = [

    {
        title:"Satellite",
        status:"Connected"
    },

    {
        title:"Backend",
        status:"Running"
    },

    {
        title:"AI Models",
        status:"Ready"
    },

    {
        title:"Database",
        status:"Connected"
    }

];

export default function MissionStatus(){

    return(

        <div className="bg-[#101B33] rounded-xl p-5">

            <h2 className="text-xl font-bold mb-5">

                Mission Status

            </h2>

            {

                items.map((item)=>(

                    <div
                    key={item.title}
                    className="flex justify-between py-3 border-b border-slate-700">

                        <span>

                            {item.title}

                        </span>

                        <span className="text-green-400">

                            {item.status}

                        </span>

                    </div>

                ))

            }

        </div>

    )

}