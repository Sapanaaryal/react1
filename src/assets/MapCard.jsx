// rafce
import React from 'react'


const MapCard = () => {
    const cardData=[
        {
            image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFYqoKTu_o3Zns2yExbst2Co84Gpc2Q1RJbA&s",
            title:" Nature",
            description: " At the Crossroads Between Marketing and Google Rules: How to Optimise Images!"

        },
        {
            image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFYqoKTu_o3Zns2yExbst2Co84Gpc2Q1RJbA&s",
            title:" Rain",
            description: " At the Crossroads Between Marketing and Google Rules: How to Optimise Images!"

        },
        {
            image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFYqoKTu_o3Zns2yExbst2Co84Gpc2Q1RJbA&s",
            title:" Camera",
            description: " At the Crossroads Between Marketing and Google Rules: How to Optimise Images!"

        }

    ]
return(
    <div>
        {cardData.map((val,i)=>{
            return(
                <div>
                    <div>
                        <img src={val.image} alt={val.title}/>
                    </div>
                    <div>
                        {val.title}
                    </div>
                    <div>{val.description}</div>
                    </div>
            )
        })}
        </div>
)
    

}

export default MapCard