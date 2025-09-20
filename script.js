document.addEventListener("DOMContentLoaded", () => {
  const catalogoContainer = document.getElementById("catalogo");

  // Cargar datos desde el archivo JSON
  fetch("java.json")
    .then((response) => response.json())
    .then((data) => {
      data.forEach((property) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <img src="${property.imagen}" alt="${property.nombre}" />
            <div class="info">
              <h4>${property.ciudad}</h4>
              <p class="price">$${property.precio_actual.toLocaleString()}</p>
              <p class="old-price">$${property.precio_anterior.toLocaleString()}</p>
              <p>${property.nombre} - ${property.categoria}</p>
              <p>${property.area} - ${property.habitaciones} Hab. - ${
          property.baños
        } Baños - ${property.parqueaderos} Parq.</p>
            </div>
          `;
        catalogoContainer.appendChild(card);
      });
    })
    .catch((error) => console.error("Error al cargar el catálogo:", error));
});
