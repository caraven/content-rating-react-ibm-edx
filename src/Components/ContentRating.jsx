
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();

    this.state = {
        likes: 0,
        dislikes: 0,
        totalRatings: 0,
        handleLike:() => {
            this.setState((prevState) => ({
                likes: prevState.likes + 1,
                totalRatings: prevState.totalRatings + 1
            }));
        },
        handleDislike:() => {
            this.setState((prevState) => ({
                dislikes: prevState.dislikes + 1,
                totalRatings: prevState.totalRatings + 1
            }));
        }
    };
  }
  render() {
    return (
     <>
     <h1>Calificación de Contenido de Texto</h1>
     <div className='content-rating'></div>
        <p>
             Ingeniero electrónico desarrrollador enfocado a cualquiera de los siguientes campos:
                • Ingeniero de diseño electrónico y/o de pruebas.
                • Desarrollador de software en bajo nivel.
                • Administrador, diseñador o desarrollador de software web backend o full stack.

                Intereses:
                • Sistemas digitales e informáticos
                • IoT
                • Analítica de datos
                • Machine learning e inteligenia artifical

                Destrezas:
                • Programación de microcontroladores
                • Diseño y la implementación de sistemas embebidos
                • Desarrollo de software embebido y web. 
                • Implementación y operación de los componentes electrónicos que requiera un proyecto, tales como sensores, transductores, acondicionadores de señal, controladores, drivers para el manejo de motores, actuadores, etc.
                • Experiencia en la implementación de redes neuronales
                • Apoyo en el diseño y construcción de subestaciones
                • Selección y manejo de equipos de alta potencia
                • Diseño y el despliegue de la infraestructura de comunicaciones (protecciones y SCADA) que una subestación requiere
                • Manejo de personal
                • Manejo de relaciones con proveedores y clientes.
        </p>
        <div className='rating-buttons'>
            <button className="like-button" onClick={this.state.handleLike}>
                Me gusta ({this.state.likes})
            </button>
            <button className="dislike-button" onClick={this.state.handleDislike}>
                No me gusta ({this.state.dislikes})
            </button>
            <p>Total ratings: {this.state.totalRatings}</p>
        </div>
     </>
    );
  }
}

export default ContentRating;
