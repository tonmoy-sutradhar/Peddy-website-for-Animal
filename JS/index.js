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
  // console.log(petId);
  const uri = `https://openapi.programming-hero.com/api/peddy/pet/${petId}`;
  const res = await fetch(uri);
  const data = await res.json();
  displayPetsDetails(data.petData);
};

// display pets details
const displayPetsDetails = (petDetails) => {
  const {
    breed,
    category,
    date_of_birth,
    gender,
    price,
    image,
    pet_name,
    pet_details,
    vaccinated_status,
  } = petDetails;
  console.log(petDetails);
  const detailsPets = document.getElementById("modalContent");
  detailsPets.innerHTML = `
  <img class="w-full mx-auto rounded-xl pb-4" src=${image} />
  <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://img.icons8.com/?size=50&id=123612&format=png"/> Breed: ${breed}</p>
  <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://image.shutterstock.com/image-vector/thin-line-calendar-icon-mobile-260nw-1020205951.jpg"/> Birth: ${date_of_birth}</p>
  <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://img.icons8.com/?size=48&id=Tv19QIBIxxR4&format=png"/> Gender: ${gender}</p>
  <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://img.icons8.com/?size=24&id=89392&format=png"/> price: ${price} $</p>

  <p class="text-gray-500 flex gap-1"><img class="w-5" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqOgqc7ZplWBMhgHLOFlq1UAV2JrmzpiZ3oQ&s"/> vaccinated status: ${vaccinated_status}</p>

  <p class = "border-b-2 border-gray-500 mb-4 mt-4"> </p>
  <h1 class="text-xl font-bold pb-3">Detail Information</h1>
  <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. 
The point of using is that it has a more-or-less normal distribution of letters, as opposed to using.</p>

  `;
  document.getElementById("showModalData").click();
};

// Click like button
const likeBtnImg = async (petId) => {
  console.log(petId);
  // const { breed, category, date_of_birth, gender, price, image, pet_name } =
  //   likeImg;
  const res = await fetch`https://openapi.programming-hero.com/api/peddy/pets`;
  const data = await res.json();
  // console.log(data.pets);
  displayLikeImg(data.pets);
};

const displayLikeImg = (petsimgLike) => {
  console.log(petsimgLike);

  petsimgLike.forEach((item) => {
    const { image } = petsimgLike;
    const likeContainer = document.getElementById("likeImg-btn");
    const LContainer = document.createElement("div");
    LContainer.innerHTML = `
      <img class="rounded-lg" src="${item.image}" />
    `;
    likeContainer.appendChild(LContainer);
  });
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
    <h1 class="text-3xl font-bold">No Information Available</h1>
    <p class="text-gray-500 text-center w-3/4">Pets are domesticated animals kept for companionship and enjoyment. They often provide emotional support and can include cats, dogs, birds, and small mammals. </p>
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
         <button onclick="likeBtnImg('${
           item.petId
         }')" class="btn btn-sm">👍</button>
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
