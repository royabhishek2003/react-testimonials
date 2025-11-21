import react , {useState} from 'react';
import Card from './Card';

function Testimonial({reviews}) {
    const [i, seti]= useState(0);

    function forwardchange() {
        if(i < 4) seti(i + 1);
        else seti(0);
    }

    function backwardchange() {
        if(i > 0) seti(i - 1);
        else seti(4);
    }

    function surprise() {
        let x = Math.floor(Math.random() * (4 - 0 + 1));
        seti(x);
    }

    const allfunction=[forwardchange,backwardchange,surprise];

    return (
        <div className="testimonial-wrapper">
            <Card
              review={reviews[i]}
              allfunction={allfunction}
            />
        </div>
    )
}

export default Testimonial;
