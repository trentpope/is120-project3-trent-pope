// supabase connection
const db = supabase.createClient(
  "https://ulbzhhanpvjvbjnsbyem.supabase.co",
  "sb_publishable_fb-kanGZx65kOoTnb8VDgw_vvdDJfu1",
);

// variables for inputs
const carNameInput = document.getElementById("car-name-input");
const mileageInput = document.getElementById("mileage-input");
const saveButton = document.getElementById("save-button");
const carList = document.getElementById("car-list");

// save button that handles both create and update
let editingId = null;

// read all function

async function getAllCars() {
  const { data, error } = await db
    .from("cars")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error(error);
    return;
  }

  carList.innerHTML = "";

  for (const car of data) {
    carList.innerHTML += `
        <div class="car-card">
        <h3>${car.car_name}</h3>
        <p>Mileage: ${car.mileage}</p>
        <button onclick="startEdit(${car.id}, '${car.car_name}', ${car.mileage})">Edit</button>
        <button onclick="deleteCar(${car.id})">Delete</button>
        <p>Last Updated: ${car.updated_at}</p>
        <p>Added Date: ${car.created_at}</p>
        </div>
        `;
  }
}

// create new row function

async function createCar() {
  const car_name = carNameInput.value;
  const mileage = Number(mileageInput.value);

  const { error } = await db.from("cars").insert([{ car_name, mileage }]);
  if (error) {
    console.error(error);
    return;
  }

  carNameInput.value = "";
  mileageInput.value = "";

  getAllCars();
}

// save button thing to make sure that it edits something that already exists instead of creating a duplicate row

saveButton.addEventListener("click", function () {
  if (editingId === null) {
    createCar();
  } else {
    updateCar();
  }
});

function startEdit(id, carName, mileage) {
  editingId = id;
  carNameInput.value = carName;
  mileageInput.value = mileage;
  saveButton.textContent = "Update";
}

// update row function

async function updateCar() {
  const car_name = carNameInput.value;
  const mileage = Number(mileageInput.value);

  const { error } = await db
    .from("cars")
    .update({
      car_name,
      mileage,
      updated_at: new Date().toISOString(),
    })
    .eq("id", editingId);

  if (error) {
    console.error(error);
    return;
  }

  editingId = null;
  carNameInput.value = "";
  mileageInput.value = "";
  saveButton.textContent = "Save";

  getAllCars();
}

// delete row function

async function deleteCar(id) {
  const { error } = await db.from("cars").delete().eq("id", id);

  if (error) {
    console.error(error);
    return;
  }

  getAllCars();
}

getAllCars();
