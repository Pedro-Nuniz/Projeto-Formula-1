import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

/* =========================
   TEAMS
========================= */
const teams = [
  { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 2, name: "Mercedes", base: "Brackley, United Kingdom" },
  { id: 3, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 4, name: "Ferrari", base: "Maranello, Italy" },
  { id: 5, name: "Alpine", base: "Enstone, United Kingdom" },
  { id: 6, name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { id: 7, name: "Alfa Romeo Racing", base: "Hinwil, Switzerland" },
  { id: 8, name: "AlphaTauri", base: "Faenza, Italy" },
  { id: 9, name: "Williams", base: "Grove, United Kingdom" },
  { id: 10, name: "Haas", base: "Kannapolis, United States" },

  // extras
  { id: 11, name: "Sauber", base: "Hinwil, Switzerland" },
  { id: 12, name: "Lotus F1 Team", base: "Enstone, United Kingdom" },
  { id: 13, name: "Brawn GP", base: "Brackley, United Kingdom" },
  { id: 14, name: "Renault F1 Team", base: "Enstone, United Kingdom" }
];

/* =========================
   DRIVERS
========================= */
const drivers = [
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 2, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 3, name: "Lando Norris", team: "McLaren" },
  { id: 4, name: "Charles Leclerc", team: "Ferrari" },
  { id: 5, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 6, name: "George Russell", team: "Mercedes" },
  { id: 7, name: "Oscar Piastri", team: "McLaren" },
  { id: 8, name: "Sergio Pérez", team: "Red Bull Racing" }
];

/* =========================
   CARS
========================= */
const cars = [
  { id: 1, model: "RB20", team: "Red Bull Racing", engine: "Honda" },
  { id: 2, model: "W15", team: "Mercedes", engine: "Mercedes" },
  { id: 3, model: "SF-24", team: "Ferrari", engine: "Ferrari" },
  { id: 4, model: "MCL38", team: "McLaren", engine: "Mercedes" },
  { id: 5, model: "AMR24", team: "Aston Martin", engine: "Mercedes" }
];

/* =========================
   ROUTES
========================= */

// TEAMS com filtro por país
server.get("/teams", async (request, response) => {
  const { country } = request.query as { country?: string };

  let result = teams;

  if (country) {
    result = teams.filter((t) =>
      t.base.toLowerCase().includes(country.toLowerCase())
    );
  }

  return { teams: result };
});

// DRIVERS com filtro por equipe
server.get("/drivers", async (request, response) => {
  const { team } = request.query as { team?: string };

  let result = drivers;

  if (team) {
    result = drivers.filter((d) =>
      d.team.toLowerCase().includes(team.toLowerCase())
    );
  }

  return { drivers: result };
});

// DRIVER por ID
interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      response.code(404);
      return { message: "Driver Not Found" };
    }

    return { driver };
  }
);

// CARS com filtro por equipe
server.get("/cars", async (request, response) => {
  const { team } = request.query as { team?: string };

  let result = cars;

  if (team) {
    result = cars.filter((c) =>
      c.team.toLowerCase().includes(team.toLowerCase())
    );
  }

  return { cars: result };
});

/* =========================
   START SERVER
========================= */
server.listen({ port: 3333 }, () => {
  console.log("🚀 Server running on http://localhost:3333");
});