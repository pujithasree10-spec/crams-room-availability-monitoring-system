const API_BASE_URL = "https://crams-backend-4if0.onrender.com/api";

export async function getClassrooms() {
  const response = await fetch(`${API_BASE_URL}/classrooms`);

  if (!response.ok) {
    throw new Error("Failed to fetch classrooms");
  }

  return response.json();
}

export async function getTimetable() {
  const response = await fetch(`${API_BASE_URL}/timetable`);

  if (!response.ok) {
    throw new Error("Failed to fetch timetable");
  }

  return response.json();
}
export async function searchAvailability(filters: {
  buildingId?: string;
  floorNumber?: number | string;
  day?: string;
  slotCode?: string;
  time?: string;
  roomNumberQuery?: string;
}) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "ALL" && value !== "") {
      params.set(key, String(value));
    }
  });

  const response = await fetch(
    `${API_BASE_URL}/availability?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Failed to retrieve room availability");
  }

  return response.json();
}