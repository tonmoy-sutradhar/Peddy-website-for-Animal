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

// Load pets details
const loadPetsDetails = async (petId) => {
  console.log(petId);
  const uri = `https://openapi.programming-hero.com/api/peddy/pet/${petId}`;
  const res = await fetch(uri);
  const data = await res.json();
  displayPetsDetails(data.petData);
};

// display pets details
const displayPetsDetails = (petDetails) => {
  const { breed, category, date_of_birth, gender, price, image, pet_name } =
    petDetails;
  console.log(petDetails);
  const detailsPets = document.getElementById("modalContent");
  detailsPets.innerHTML = `
  <img src=${image} />
  `;
  document.getElementById("showModalData").click();
};

// Display all pets ----->>
const displayPets = (pets) => {
  const petsContainer = document.getElementById("animal");
  petsContainer.innerHTML = "";

  if (pets.length === 0) {
    petsContainer.classList.remove("grid");
    petsContainer.innerHTML = `
    <div class="min-h-[300px] flex flex-col gap-5 justify-center items-center">
    <img src="images/error.webp"/>
    <h1 class="text-3xl font-bold">NO ANIMAL'S HERE</h1>
    </div>
    `;
    return;
  } else {
    petsContainer.classList.add("grid");
  }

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

      <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://img.icons8.com/?size=50&id=123612&format=png"/> Breed: ${(item.breed =
        item.breed?.length == 0 ||
        item.breed === null ||
        item.breed === undefined
          ? "Not Available"
          : item.breed)}</p>

      <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://image.shutterstock.com/image-vector/thin-line-calendar-icon-mobile-260nw-1020205951.jpg"/> Birth: ${(item.date_of_birth =
        item.date_of_birth?.length == 0 ||
        item.date_of_birth === null ||
        item.date_of_birth === undefined
          ? "Not Available"
          : item.date_of_birth)}</p>

      <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://img.icons8.com/?size=48&id=Tv19QIBIxxR4&format=png"/> Gender: ${(item.gender =
        item.gender?.length == 0 ||
        item.gender === null ||
        item.gender === undefined
          ? "Not Available"
          : item.gender)}</p>

      <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://img.icons8.com/?size=24&id=89392&format=png"/> price: ${(item.price =
        item.price?.length == 0 ||
        item.price === null ||
        item.price === undefined
          ? "Not Available"
          : item.price)}</p>
      
      <p class="border border-b-2 mt-4"> </p>

      <div class="flex justify-around py-4">
         <button class="btn btn-sm">👍</button>
         <button class="btn btn-sm text-green-600">Adopt</button>
         <button onclick="loadPetsDetails('${
           item.petId
         }')" class="btn btn-sm text-green-600">Details</button>
      </div>
      </div>
   </div>
    `;
    petsContainer.appendChild(div);
  });
};

// // Loding screen
// const loding = () => {
//   document.getElementById("spinner").style.display = "block";

//   setTimeout(function () {
//     displayPets(fase);
//   }, 2000);
// };

// load Button -->>
const loadCategoryButton = async (id) => {
  fetch(`https://openapi.programming-hero.com/api/peddy/category/${id}`)
    .then((res) => res.json())
    .then((data) => {
      // const activeBtn = document.getElementById(`btn-${id}`);
      // activeBtn.classList.add("active");
      displayPets(data.data);
      // console.log(activeBtn);
    })
    .catch((error) => console.log(error));

  // const res = await fetch(
  //   `https://openapi.programming-hero.com/api/peddy/category/${id}`
  // );
  // const data = await res.json();
  // // console.log(data.data);
  // displayPets(data.data);
};

const displayCategories = (categories) => {
  const categoryContainer = document.getElementById("categories-btn");
  categories.forEach((item) => {
    const buttonContainer = document.createElement("div");
    // id="btn-(${item.id})" for active btn
    buttonContainer.innerHTML = `
      <button onclick="loadCategoryButton('${item.category}')"  class="btn text-xl font-bold px-9 bg-white border-2 category-btn" >
      <img class="w-8 " src="${item.category_icon}" />
      ${item.category}

      </button>
    `;
    categoryContainer.appendChild(buttonContainer);
  });
};

loadCategory();
loadPets();
// loding();
