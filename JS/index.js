const loadCategory = async () => {
  const res =
    await fetch`https://openapi.programming-hero.com/api/peddy/categories`;
  const data = await res.json();
  displayCategories(data.categories);
};

const loadPets = async () => {
  const res = await fetch`https://openapi.programming-hero.com/api/peddy/pets`;
  const data = await res.json();
  displayPets(data.pets);
};

const displayPets = (pets) => {
  const petsContainer = document.getElementById("animal");
  pets.forEach((item) => {
    const { breed, category, date_of_birth, gender, price, image, pet_name } =
      item;
    const div = document.createElement("div");
    div.innerHTML = `
    <div class="rounded-xl w-72 shadow-xl border-2 border-gray-200">
  <figure class ="h-[200px]">
    <img
      class ="w-full  h-full object-cover p-2 rounded-2xl"
      src=${image} />
    </figure>
      <div class="px-3 py-1">
      <h2 class="text-xl font-bold">${pet_name}</h2>

      <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://img.icons8.com/?size=50&id=123612&format=png"/> Breed: ${breed}</p>

      <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://image.shutterstock.com/image-vector/thin-line-calendar-icon-mobile-260nw-1020205951.jpg"/> Birth: ${date_of_birth}</p>

      <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://img.icons8.com/?size=48&id=Tv19QIBIxxR4&format=png"/> Gender: ${gender}</p>

      <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://img.icons8.com/?size=24&id=89392&format=png"/> price: ${price}</p>
      
      <p class="border border-b-2 mt-4"> </p>

      <div class="flex justify-around py-4">
         <button class="btn btn-sm">👍</button>
         <button class="btn btn-sm text-green-600">Adopt</button>
         <button class="btn btn-sm text-green-600">Details</button>
      </div>
      </div>
   </div>
    `;
    petsContainer.appendChild(div);
  });
};

const displayCategories = (categories) => {
  const categoryContainer = document.getElementById("categories-btn");
  categories.forEach((item) => {
    console.log(item);

    // create a button -->>
    const button = document.createElement("button");
    button.classList = "btn";
    button.innerHTML = item.category;
    categoryContainer.appendChild(button);
  });
};

loadCategory();
loadPets();
