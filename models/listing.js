const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    }, 
    description: String,
    image: {
        filename: {
        type: String,
        default: "listingimage",
        },
        url: {
        type: String,
        default: "https://unsplash.com/photos/snowy-mountain-peaks-at-golden-hour-1_gd5y2G2so",
        set: (v) => (
            v === "" 
                ? "https://unsplash.com/photos/snowy-mountain-peaks-at-golden-hour-1_gd5y2G2so "
                : v),
        },
    },
    // image: {
    //     type: String,
    //     default: "https://unsplash.com/photos/snowy-mountain-peaks-at-golden-hour-1_gd5y2G2so",
    //     set: (v) => 
    //         v === "" 
    //             ? "https://unsplash.com/photos/snowy-mountain-peaks-at-golden-hour-1_gd5y2G2so"
    //             : v,
    // }, 
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;



