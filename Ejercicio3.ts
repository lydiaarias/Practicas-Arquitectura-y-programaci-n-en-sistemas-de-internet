// Ejercio 3
async function obtenerTitulosDePosts(): Promise<string[]> {
    return fetch("https://jsonplaceholder.typicode.com/posts")
      .then(respuesta => {
        if (!respuesta.ok) {
          throw new Error(`Error en la petición: ${respuesta.status}`);
        }
        return respuesta.json();
      })
      .then((datos: { title: string }[]) => {
        // Extraemos los títulos
        return datos.map(post => post.title);
      })
      .catch(error => {
        throw new Error(`No se pudieron obtener los posts: ${(error as Error).message}`);
      });
  }
   
  // Ejemplo de uso:
  obtenerTitulosDePosts()
    .then(titulos => {
      console.log(`Títulos de los posts: ${titulos}`);
    })
    .catch(error => {
      console.error(`Error al obtener los títulos: ${error}`);
    });
   
  // Ejemplo con async/await (opcional, para practicar):
  async function ejecutarObtenerTitulos() {
    try {
      const titulos = await obtenerTitulosDePosts();
      console.log(`Títulos de los posts (con async/await): ${titulos}`);
    } catch (error) {
      console.error(`Error al obtener los títulos (con async/await): ${error}`);
    }
  }
   
  ejecutarObtenerTitulos();