import { db } from "./src/db/client";

async function main() {
  try {
    const { count, error } = await db.from("laptops").select("*", { count: "exact", head: true });
    console.log("LAPTOPS_COUNT:", count);
    if (error) console.error("COUNT_ERROR:", error);

    const { data: rows, error: rowsErr } = await db.from("laptops").select("id, slug, model_name");
    console.log("ACTUAL_ROWS_FETCHED:", rows?.length);
    if (rows) {
      console.log("SLUGS:", rows.map((r) => r.slug).join(", "));
    }
    if (rowsErr) console.error("ROWS_ERROR:", rowsErr);

    const { data: images, error: imgErr } = await db.from("laptop_images").select("id, url, laptop_id");
    console.log("IMAGES_COUNT:", images?.length);
    if (images && images.length > 0) {
      console.log("SAMPLE_IMAGE_URL:", images[0].url);
    }
    if (imgErr) console.error("IMG_ERROR:", imgErr);
  } catch (err) {
    console.error("EXCEPTION:", err);
  }
}

main();
