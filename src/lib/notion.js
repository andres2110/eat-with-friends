import { Client } from "@notionhq/client";

const notion = new Client({ auth: import.meta.env.NOTION_SECRET });

export async function getRestaurants() {
  const response = await notion.databases.query({
    database_id: import.meta.env.NOTION_DATABASE_ID,
    filter: {
      property: "Status",
      type: "status",
      status: {
        equals: "No planeado",
      },
    },
  });
  return response.results.map((page) => {
    return {
      id: page.id,
      name: page.properties["Nombre Restaurante"].title[0]?.plain_text || "Sin nombre",
      localization: page.properties.Localizacion.url || "#",
    };
  });
}

export async function verifyMonth() {
  const response = await notion.databases.query({
    database_id: import.meta.env.NOTION_DATABASE_ID,
    filter: {
      property: "Status",
      type: "status",
      status: {
        equals: "Planificado",
      },
    },
  });
  // console.log();

  return response.results.map((page) => {
    return {
      id: page.id,
      name: page.properties["Nombre Restaurante"].title[0]?.plain_text || "Sin nombre",
      localization: page.properties.Localizacion.url || "#",
    };
  });
}
