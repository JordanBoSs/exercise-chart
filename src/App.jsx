import { useState } from "react";
import "./App.css";
import Header from "./components/Header";

const animales = [
	{
		nombre: "Tigre",
		imagen:
			"https://images.unsplash.com/photo-1477764250597-dffe9f601ae8?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		habitat: "Selvas y bosques de Asia",
		dieta: "Carnívoro",
		peligro: "En peligro de extinción",
	},
	{
		nombre: "Elefante Africano",
		imagen:
			"https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?q=80&w=3264&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		habitat: "Sabana africana",
		dieta: "Herbívoro",
		peligro: "Vulnerable",
	},
	{
		nombre: "Pingüino Emperador",
		imagen:
			"https://images.unsplash.com/photo-1517783999520-f068d7431a60?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		habitat: "Antártida",
		dieta: "Carnívoro (peces y crustáceos)",
		peligro: "Casi amenazado",
	},
	{
		nombre: "Oso Polar",
		imagen:
			"https://images.unsplash.com/photo-1590787996529-a542c86ca267?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		habitat: "Ártico",
		dieta: "Carnívoro",
		peligro: "Vulnerable",
	},
	{
		nombre: "Gorila de Montaña",
		imagen:
			"https://images.unsplash.com/photo-1557446125-1407c9264ff0?q=80&w=2052&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		habitat: "Bosques montañosos de África",
		dieta: "Herbívoro",
		peligro: "En peligro de extinción",
	},
	{
		nombre: "Ballena Azul",
		imagen:
			"https://plus.unsplash.com/premium_photo-1661810270059-45ee9df6b536?q=80&w=3300&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		habitat: "Océanos",
		dieta: "Carnívoro (krill)",
		peligro: "En peligro de extinción",
	},
	{
		nombre: "Canguro",
		imagen:
			"https://images.unsplash.com/photo-1575699914911-0027c7b95fb6?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		habitat: "Australia",
		dieta: "Herbívoro",
		peligro: "Preocupación menor",
	},
	{
		nombre: "Lobo Gris",
		imagen:
			"https://images.unsplash.com/photo-1572008125457-15e3be61ce3e?q=80&w=3264&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		habitat: "Bosques y tundras del hemisferio norte",
		dieta: "Carnívoro",
		peligro: "Preocupación menor",
	},
	{
		nombre: "Panda Gigante",
		imagen:
			"https://images.unsplash.com/photo-1566487097168-e91a4f38bee2?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		habitat: "Bosques de bambú en China",
		dieta: "Herbívoro (bambú)",
		peligro: "Vulnerable",
	},
];

function App() {
	return (
		<>
			<Header />
			<section>
				<h1 className="text-2xl font-bold mt-8">
					Enciclopedia Animal
				</h1>
				<p className="mt-4 text-gray-700">
					Explora diferentes especies y aprende sobre su hábitat, dieta y
					estado de conservación.
				</p>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 mx-4">
					{animales.map((animal) => (
						<div
							key={animal.nombre}
							className="bg-gray-200 rounded-lg shadow p-4 mb-6"
						>
							<img
								src={animal.imagen}
								alt={animal.nombre}
								className="w-full h-48 object-cover rounded-t-lg"
							/>
							<div className="p-4">
								<h2 className="text-xl font-semibold">
									{animal.nombre}
								</h2>
								<p className="mt-2 text-gray-600">
									<strong>Hábitat:</strong> {animal.habitat}
								</p>
								<p className="mt-1 text-gray-600">
									<strong>Dieta:</strong> {animal.dieta}
								</p>
								<p className="mt-1 text-gray-600">
									<strong>Peligro de extinción:</strong> {animal.peligro}
								</p>
							</div>
						</div>
					))}
				</div>
			</section>
		</>
	);
}

export default App;
