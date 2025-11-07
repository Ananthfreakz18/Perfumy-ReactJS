import p1 from "../assets/images/p1.jpg"
import p2 from "../assets/images/p2.jpg"
import p3 from "../assets/images/p3.jpg"
import p4 from "../assets/images/p4.jpg"


function Recommended(){
    return(
         <div class="rec">
        <h1> Recommended for you</h1>
        <p>Pick the best fit</p>

        <div class="total_box">
            <div class="rec__contant">
                <img src={p1} alt=""/>
                <h3>2025 Python Data Visaulisation class</h3>
                <p>col steel</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div class="rec__contant">
                <img src={p2} alt=""/>
                <h3>2025 Python Data Visaulisation class</h3>
                <p>col steel</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div class="rec__contant">
                <img src={p3} alt=""/>
                <h3>2025 Python Data Visaulisation class</h3>
                <p>col steel</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
            <div class="rec__contant">
                <img src={p4} alt=""/>
                <h3>2025 Python Data Visaulisation class</h3>
                <p>col steel</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p>₹449 <del>1999</del></p>
            </div>
        </div>
    </div>
    )
}

export default Recommended