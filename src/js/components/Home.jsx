import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-solid-svg-icons';
import ReactDOM from "react-dom/client";
import React from "react";

// Componente principal
const Home = (props) => {
	return (
		<div className="bigCounter">
			<div className="calendar">
				<FontAwesomeIcon icon={faClock} />			
			</div>
			<div className="four">{props.digitFour}</div>
			<div className="three">{props.digitThree}</div>
			<div className="two">{props.digitTwo}</div>
			<div className="one">{props.digitOne}</div>
		</div>
	);
};

// Crear el root una sola vez
const root = ReactDOM.createRoot(document.getElementById("root"));

// Lógica del contador
let counter = 0;
setInterval(function(){
	let four = Math.floor(counter / 1000) % 10;
	let three = Math.floor(counter / 100) % 10;
	let two = Math.floor(counter / 10) % 10;
	let one = counter % 10;

	root.render(
		<Home
			digitOne={one}
			digitTwo={two}
			digitThree={three}
			digitFour={four}
		/>
	);

	counter++;
}, 1000);

export default Home;
