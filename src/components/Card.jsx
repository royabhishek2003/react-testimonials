import { IoIosArrowRoundForward } from "react-icons/io";
import { IoIosArrowRoundBack } from "react-icons/io";
import { RiDoubleQuotesL } from "react-icons/ri";
// import { RiDoubleQuotesR } from "react-icons/ri";
import { RiDoubleQuotesR } from "react-icons/ri";

function Card({review,allfunction}) {
    return (
        <div className="card">
            
            <div className="img-wrapper">
                <img src={review.image} className="profile-img" />
            </div>

            <p className="name">{review.name}</p>
            <p className="job">{review.job}</p>

            <div className="quote-icon">
                <RiDoubleQuotesL />
            </div>

            <p className="text">{review.text}</p>

            <div className="quote-icon bottom">
                <RiDoubleQuotesR />
            </div>

            <div className="arrow-btns">
                <button onClick={()=>{allfunction[1]()}} className="arrow-btn">
                    <IoIosArrowRoundBack/>
                </button>

                <button onClick={()=>{allfunction[0]()}} className="arrow-btn">
                    <IoIosArrowRoundForward/>
                </button>
            </div>

            <div className="surprise-wrapper">
                <button onClick={()=>{allfunction[2]()}} className="surprise-btn">
                    Surprise Me
                </button>
            </div>

        </div>
    )
}

export default Card;
