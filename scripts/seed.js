const mongoose = require('mongoose');
const Crop = require('../models/Crop');
const CropTask = require('../models/CropTask');

const MONGO_URI = 'mongodb://127.0.0.1:27017/framfriend';

const seedData = async () => {
    await mongoose.connect(MONGO_URI);
    await Crop.deleteMany({});
    await CropTask.deleteMany({});

    console.log('Cleared existing crop data. Seeding new data for Kerala...');

    await Crop.insertMany([
        { crop_id: "rice_mundakan_kerala", crop_name: "Rice (Paddy)", variety: "Mundakan Season", avg_duration_days: 120 },
        { crop_id: "coconut_wct_kerala", crop_name: "Coconut", variety: "West Coast Tall", avg_duration_days: 3650 },
        { crop_id: "rubber_rrii105_kerala", crop_name: "Rubber", variety: "RRII 105", avg_duration_days: 2555 },
        { crop_id: "pepper_panniyur1_kerala", crop_name: "Black Pepper", variety: "Panniyur-1", avg_duration_days: 1095 },
        { crop_id: "banana_nendran_kerala", crop_name: "Banana", variety: "Nendran", avg_duration_days: 300 },
        { crop_id: "ginger_rio_kerala", crop_name: "Ginger", variety: "Rio de Janeiro", avg_duration_days: 240 },
        { crop_id: "turmeric_prathibha_kerala", crop_name: "Turmeric", variety: "Prathibha", avg_duration_days: 210 },
        { crop_id: "tapioca_h226_kerala", crop_name: "Tapioca (Cassava)", variety: "Sree Vijaya (H-226)", avg_duration_days: 300 },
        { crop_id: "cardamom_malabar_kerala", crop_name: "Cardamom", variety: "Malabar", avg_duration_days: 1095 },
        { crop_id: "bittergourd_preethi_kerala", crop_name: "Bitter Gourd", variety: "Preethi", avg_duration_days: 120 },
        { crop_id: "okra_arka_kerala", crop_name: "Okra (Lady's Finger)", variety: "Arka Anamika", avg_duration_days: 90 },
        { crop_id: "tomato_shakthi_kerala", crop_name: "Tomato", variety: "Shakthi", avg_duration_days: 140 },
        { crop_id: "cucumber_aa_kerala", crop_name: "Cucumber", variety: "Arunima", avg_duration_days: 80 },
        { crop_id: "yam_gajendra_kerala", crop_name: "Elephant Foot Yam", variety: "Gajendra", avg_duration_days: 240 },
        { crop_id: "pineapple_kew_kerala", crop_name: "Pineapple", variety: "Kew", avg_duration_days: 540 },
        { crop_id: "jackfruit_allseason_kerala", crop_name: "Jackfruit", variety: "All Season", avg_duration_days: 1825 },
        { crop_id: "mango_neelam_kerala", crop_name: "Mango", variety: "Neelam", avg_duration_days: 1825 },
        { crop_id: "coffee_robusta_kerala", crop_name: "Coffee", variety: "Robusta", avg_duration_days: 1460 },
        { crop_id: "arecanut_mangal_kerala", crop_name: "Arecanut", variety: "Mangala", avg_duration_days: 1825 },
        { crop_id: "nutmeg_viswa_kerala", crop_name: "Nutmeg", variety: "Viswashree", avg_duration_days: 2555 }
    ]);

    console.log('Crops created successfully.');

    await CropTask.insertMany([
        { crop_id: "rice_mundakan_kerala", task_name: "Land Preparation", days_after_sowing: -15, task_description: "Plough the field 2-3 times and level it properly.", task_type: "Weeding" },
        { crop_id: "rice_mundakan_kerala", task_name: "Basal Fertilizer", days_after_sowing: 0, task_description: "Apply NPK mixture and organic manure as basal dose before transplanting.", task_type: "Fertilizer" },
        { crop_id: "rice_mundakan_kerala", task_name: "Transplanting", days_after_sowing: 1, task_description: "Transplant 2-3 seedlings per hill at proper spacing.", task_type: "Default" },
        { crop_id: "rice_mundakan_kerala", task_name: "First Weeding", days_after_sowing: 20, task_description: "Perform hand weeding to control initial weed growth.", task_type: "Weeding" },
        { crop_id: "rice_mundakan_kerala", task_name: "First Top Dressing", days_after_sowing: 25, task_description: "Apply first split dose of Nitrogen (Urea).", task_type: "Fertilizer" },
        { crop_id: "rice_mundakan_kerala", task_name: "Pest Scouting", days_after_sowing: 40, task_description: "Scout for pests like Stem Borer and Leaf Folder.", task_type: "Pest Control" },
        { crop_id: "rice_mundakan_kerala", task_name: "Second Top Dressing", days_after_sowing: 50, task_description: "Apply second split dose of Nitrogen and Potash.", task_type: "Fertilizer" },
        { crop_id: "rice_mundakan_kerala", task_name: "Harvesting", days_after_sowing: 115, task_description: "Harvest when 80% of the grains are golden yellow.", task_type: "Harvesting" },
        { crop_id: "coconut_wct_kerala", task_name: "Basin Opening & Weeding", days_after_sowing: 0, task_description: "Open circular basins around the palm and remove weeds before monsoon.", task_type: "Weeding" },
        { crop_id: "coconut_wct_kerala", task_name: "Pre-Monsoon Fertilization", days_after_sowing: 15, task_description: "Apply 1/3 dose of NPK fertilizers along with organic manure.", task_type: "Fertilizer" },
        { crop_id: "coconut_wct_kerala", task_name: "Pest Control (Rhinoceros Beetle)", days_after_sowing: 30, task_description: "Place pheromone traps to manage Rhinoceros Beetle.", task_type: "Pest Control" },
        { crop_id: "coconut_wct_kerala", task_name: "Post-Monsoon Fertilization", days_after_sowing: 120, task_description: "Apply remaining 2/3 dose of NPK fertilizers.", task_type: "Fertilizer" },
        { crop_id: "coconut_wct_kerala", task_name: "Irrigation Starts", days_after_sowing: 180, task_description: "Start irrigation from December to May if no rain.", task_type: "Irrigation" },
        { crop_id: "coconut_wct_kerala", task_name: "Harvesting Cycle", days_after_sowing: 365, task_description: "Harvesting is typically done every 45-60 days year-round.", task_type: "Harvesting" },
        { crop_id: "rubber_rrii105_kerala", task_name: "Fertilizer Application", days_after_sowing: 120, task_description: "Apply NPK mixture in May-June after first rains.", task_type: "Fertilizer" },
        { crop_id: "rubber_rrii105_kerala", task_name: "Disease Management (Leaf Fall)", days_after_sowing: 150, task_description: "Prophylactic spraying for Abnormal Leaf Fall disease during monsoon.", task_type: "Pest Control" },
        { crop_id: "rubber_rrii105_kerala", task_name: "Tapping Season Begins", days_after_sowing: 240, task_description: "Tapping usually resumes after heavy monsoon season in September.", task_type: "Harvesting" },
        { crop_id: "rubber_rrii105_kerala", task_name: "Rain Guarding", days_after_sowing: 30, task_description: "Fix rain guards (plastic shields) before monsoon to continue tapping.", task_type: "Default" },
        { crop_id: "pepper_panniyur1_kerala", task_name: "Planting Cuttings", days_after_sowing: 0, task_description: "Plant rooted cuttings at the base of support trees.", task_type: "Default" },
        { crop_id: "pepper_panniyur1_kerala", task_name: "Mulching", days_after_sowing: 15, task_description: "Apply a thick layer of green leaves as mulch to conserve moisture.", task_type: "Weeding" },
        { crop_id: "pepper_panniyur1_kerala", task_name: "First Fertilization", days_after_sowing: 90, task_description: "Apply first dose of NPK and organic manure in August-September.", task_type: "Fertilizer" },
        { crop_id: "pepper_panniyur1_kerala", task_name: "Training Vines", days_after_sowing: 120, task_description: "Tie the growing vines to the support tree.", task_type: "Default" },
        { crop_id: "pepper_panniyur1_kerala", task_name: "Disease Watch (Quick Wilt)", days_after_sowing: 150, task_description: "Inspect for Quick Wilt disease symptoms, apply preventive drenching.", task_type: "Pest Control" },
        { crop_id: "pepper_panniyur1_kerala", task_name: "Harvesting", days_after_sowing: 240, task_description: "Harvest spikes when one or two berries turn yellow-orange.", task_type: "Harvesting" },
        { crop_id: "banana_nendran_kerala", task_name: "Planting Suckers", days_after_sowing: 0, task_description: "Plant healthy suckers in well-prepared pits.", task_type: "Default" },
        { crop_id: "banana_nendran_kerala", task_name: "First Fertilizer Dose", days_after_sowing: 30, task_description: "Apply first dose of NPK mixture.", task_type: "Fertilizer" },
        { crop_id: "banana_nendran_kerala", task_name: "De-suckering", days_after_sowing: 60, task_description: "Remove unwanted suckers growing from the base.", task_type: "Weeding" },
        { crop_id: "banana_nendran_kerala", task_name: "Second Fertilizer Dose", days_after_sowing: 75, task_description: "Apply second dose of NPK and Potash.", task_type: "Fertilizer" },
        { crop_id: "banana_nendran_kerala", task_name: "Propping", days_after_sowing: 180, task_description: "Support the plant with bamboo poles as the bunch gets heavy.", task_type: "Default" },
        { crop_id: "banana_nendran_kerala", task_name: "Harvesting", days_after_sowing: 280, task_description: "Harvest the bunch when fruits are plump and have turned light green.", task_type: "Harvesting" },
        { crop_id: "ginger_rio_kerala", task_name: "Land Preparation", days_after_sowing: -10, task_description: "Prepare raised beds for planting.", task_type: "Default" },
        { crop_id: "ginger_rio_kerala", task_name: "Planting Rhizomes", days_after_sowing: 0, task_description: "Plant seed rhizomes on raised beds.", task_type: "Default" },
        { crop_id: "ginger_rio_kerala", task_name: "Mulching", days_after_sowing: 5, task_description: "Apply first layer of green leaf mulch immediately after planting.", task_type: "Weeding" },
        { crop_id: "ginger_rio_kerala", task_name: "First Fertilization", days_after_sowing: 45, task_description: "Apply first split dose of NPK.", task_type: "Fertilizer" },
        { crop_id: "ginger_rio_kerala", task_name: "Second Mulching & Weeding", days_after_sowing: 60, task_description: "Perform weeding and apply second layer of mulch.", task_type: "Weeding" },
        { crop_id: "ginger_rio_kerala", task_name: "Second Fertilization", days_after_sowing: 90, task_description: "Apply second dose of NPK.", task_type: "Fertilizer" },
        { crop_id: "ginger_rio_kerala", task_name: "Harvesting", days_after_sowing: 220, task_description: "Harvest when leaves turn yellow and start to dry.", task_type: "Harvesting" },
        { crop_id: "turmeric_prathibha_kerala", task_name: "Planting Rhizomes", days_after_sowing: 0, task_description: "Plant mother or finger rhizomes on raised beds.", task_type: "Default" },
        { crop_id: "turmeric_prathibha_kerala", task_name: "Mulching", days_after_sowing: 5, task_description: "Apply a thick layer of mulch after planting.", task_type: "Weeding" },
        { crop_id: "turmeric_prathibha_kerala", task_name: "First Fertilization", days_after_sowing: 45, task_description: "Apply first dose of fertilizer.", task_type: "Fertilizer" },
        { crop_id: "turmeric_prathibha_kerala", task_name: "Earthing Up", days_after_sowing: 120, task_description: "Mound soil around the base of the plants.", task_type: "Default" },
        { crop_id: "turmeric_prathibha_kerala", task_name: "Harvesting", days_after_sowing: 200, task_description: "Harvest when lower leaves turn yellow.", task_type: "Harvesting" },
        { crop_id: "tapioca_h226_kerala", task_name: "Planting Cuttings", days_after_sowing: 0, task_description: "Plant stem cuttings in mounds or ridges.", task_type: "Default" },
        { crop_id: "tapioca_h226_kerala", task_name: "Gap Filling", days_after_sowing: 20, task_description: "Replant in spots where cuttings failed to sprout.", task_type: "Default" },
        { crop_id: "tapioca_h226_kerala", task_name: "First Fertilization & Weeding", days_after_sowing: 60, task_description: "Apply NPK fertilizer, weed, and perform first earthing up.", task_type: "Fertilizer" },
        { crop_id: "tapioca_h226_kerala", task_name: "Second Fertilization", days_after_sowing: 120, task_description: "Apply second dose of fertilizers and final earthing up.", task_type: "Fertilizer" },
        { crop_id: "tapioca_h226_kerala", task_name: "Harvesting", days_after_sowing: 270, task_description: "Harvest by uprooting the plants when tubers are mature.", task_type: "Harvesting" },
        { crop_id: "cardamom_malabar_kerala", task_name: "Planting Suckers", days_after_sowing: 0, task_description: "Plant suckers in prepared pits in June-July.", task_type: "Default" },
        { crop_id: "cardamom_malabar_kerala", task_name: "Weeding & Mulching", days_after_sowing: 60, task_description: "Perform regular weeding and mulching around the plant base.", task_type: "Weeding" },
        { crop_id: "cardamom_malabar_kerala", task_name: "Fertilizer Application", days_after_sowing: 90, task_description: "Apply first dose of organic and chemical fertilizers in September.", task_type: "Fertilizer" },
        { crop_id: "cardamom_malabar_kerala", task_name: "Trashing", days_after_sowing: 210, task_description: "Remove old and drying leaves of the plant (trashing).", task_type: "Default" },
        { crop_id: "cardamom_malabar_kerala", task_name: "Harvesting", days_after_sowing: 730, task_description: "Harvesting starts from the 3rd year onwards, typically from Oct-Feb.", task_type: "Harvesting" },
        { crop_id: "bittergourd_preethi_kerala", task_name: "Sowing Seeds", days_after_sowing: 0, task_description: "Sow 3-4 seeds per pit.", task_type: "Default" },
        { crop_id: "bittergourd_preethi_kerala", task_name: "Trellis/Pandal Setup", days_after_sowing: 20, task_description: "Set up a trellis or pandal for the vines to climb.", task_type: "Default" },
        { crop_id: "bittergourd_preethi_kerala", task_name: "First Fertilization", days_after_sowing: 30, task_description: "Apply first dose of fertilizer after weeding.", task_type: "Fertilizer" },
        { crop_id: "bittergourd_preethi_kerala", task_name: "Pest Management", days_after_sowing: 45, task_description: "Watch for fruit flies and apply traps if necessary.", task_type: "Pest Control" },
        { crop_id: "bittergourd_preethi_kerala", task_name: "Top Dressing", days_after_sowing: 60, task_description: "Apply second dose of Nitrogen fertilizer.", task_type: "Fertilizer" },
        { crop_id: "bittergourd_preethi_kerala", task_name: "Harvesting Starts", days_after_sowing: 70, task_description: "Start harvesting fruits at a tender stage, typically every 2-3 days.", task_type: "Harvesting" },
        { crop_id: "okra_arka_kerala", task_name: "Sowing Seeds", days_after_sowing: 0, task_description: "Sow seeds on ridges or raised beds.", task_type: "Default" },
        { crop_id: "okra_arka_kerala", task_name: "Thinning", days_after_sowing: 15, task_description: "Remove weaker seedlings to maintain proper spacing.", task_type: "Default" },
        { crop_id: "okra_arka_kerala", task_name: "First Top Dressing", days_after_sowing: 30, task_description: "Apply first dose of Nitrogen fertilizer and do earthing up.", task_type: "Fertilizer" },
        { crop_id: "okra_arka_kerala", task_name: "Pest Watch (Jassids)", days_after_sowing: 40, task_description: "Monitor for Jassids and Yellow Vein Mosaic virus.", task_type: "Pest Control" },
        { crop_id: "okra_arka_kerala", task_name: "Harvesting Starts", days_after_sowing: 50, task_description: "Start picking tender fruits every 1-2 days.", task_type: "Harvesting" },
        { crop_id: "tomato_shakthi_kerala", task_name: "Nursery Sowing", days_after_sowing: 0, task_description: "Sow seeds in nursery beds.", task_type: "Default" },
        { crop_id: "tomato_shakthi_kerala", task_name: "Transplanting", days_after_sowing: 25, task_description: "Transplant seedlings to the main field.", task_type: "Default" },
        { crop_id: "tomato_shakthi_kerala", task_name: "Staking", days_after_sowing: 40, task_description: "Provide support to plants using stakes to prevent lodging.", task_type: "Default" },
        { crop_id: "tomato_shakthi_kerala", task_name: "First Fertilization", days_after_sowing: 55, task_description: "Apply first dose of NPK after transplanting.", task_type: "Fertilizer" },
        { crop_id: "tomato_shakthi_kerala", task_name: "Disease Watch (Bacterial Wilt)", days_after_sowing: 70, task_description: "Monitor for signs of bacterial wilt, a common issue in Kerala.", task_type: "Pest Control" },
        { crop_id: "tomato_shakthi_kerala", task_name: "Harvesting Starts", days_after_sowing: 90, task_description: "Begin harvesting when fruits turn from green to reddish.", task_type: "Harvesting" },
        { crop_id: "cucumber_aa_kerala", task_name: "Sowing Seeds", days_after_sowing: 0, task_description: "Sow seeds directly in pits.", task_type: "Default" },
        { crop_id: "cucumber_aa_kerala", task_name: "Trellis Support", days_after_sowing: 20, task_description: "Provide a trellis for the vines to climb.", task_type: "Default" },
        { crop_id: "cucumber_aa_kerala", task_name: "Fertilization", days_after_sowing: 30, task_description: "Apply NPK mixture as a basal dose and top dress later.", task_type: "Fertilizer" },
        { crop_id: "cucumber_aa_kerala", task_name: "Irrigation", days_after_sowing: 35, task_description: "Ensure regular watering, especially during flowering.", task_type: "Irrigation" },
        { crop_id: "cucumber_aa_kerala", task_name: "Harvesting", days_after_sowing: 60, task_description: "Harvest cucumbers while they are tender.", task_type: "Harvesting" },
        { crop_id: "yam_gajendra_kerala", task_name: "Planting Corms", days_after_sowing: 0, task_description: "Plant corm pieces in well-manured pits.", task_type: "Default" },
        { crop_id: "yam_gajendra_kerala", task_name: "Mulching", days_after_sowing: 10, task_description: "Apply heavy mulch with organic matter to conserve moisture.", task_type: "Weeding" },
        { crop_id: "yam_gajendra_kerala", task_name: "Fertilization & Earthing Up", days_after_sowing: 60, task_description: "Apply NPK fertilizers and mound soil around the plant.", task_type: "Fertilizer" },
        { crop_id: "yam_gajendra_kerala", task_name: "Harvesting", days_after_sowing: 220, task_description: "Harvest when the plant stem withers and dies down.", task_type: "Harvesting" },
        { crop_id: "pineapple_kew_kerala", task_name: "Planting Suckers/Slips", days_after_sowing: 0, task_description: "Plant suckers or slips in trenches or on raised beds.", task_type: "Default" },
        { crop_id: "pineapple_kew_kerala", task_name: "Weed Control", days_after_sowing: 60, task_description: "Perform regular weeding to keep the plot clean.", task_type: "Weeding" },
        { crop_id: "pineapple_kew_kerala", task_name: "Fertilizer Application", days_after_sowing: 90, task_description: "Apply NPK mixture as a foliar spray or to the soil.", task_type: "Fertilizer" },
        { crop_id: "pineapple_kew_kerala", task_name: "Flower Induction", days_after_sowing: 365, task_description: "Apply Ethrel solution to induce uniform flowering.", task_type: "Default" },
        { crop_id: "pineapple_kew_kerala", task_name: "Harvesting", days_after_sowing: 500, task_description: "Harvest fruits when the base turns golden yellow.", task_type: "Harvesting" },
        { crop_id: "jackfruit_allseason_kerala", task_name: "Basin Preparation", days_after_sowing: 0, task_description: "Clean the basin around the tree base before monsoon.", task_type: "Weeding" },
        { crop_id: "jackfruit_allseason_kerala", task_name: "Fertilization", days_after_sowing: 15, task_description: "Apply organic manure and NPK fertilizers in the basin.", task_type: "Fertilizer" },
        { crop_id: "jackfruit_allseason_kerala", task_name: "Pruning", days_after_sowing: 180, task_description: "Prune dead or diseased branches after the main harvest.", task_type: "Default" },
        { crop_id: "mango_neelam_kerala", task_name: "Fertilizer Application", days_after_sowing: 90, task_description: "Apply manures and fertilizers in September-October.", task_type: "Fertilizer" },
        { crop_id: "mango_neelam_kerala", task_name: "Pest Management (Hopper)", days_after_sowing: 210, task_description: "Spray insecticide to control mango hoppers during flowering.", task_type: "Pest Control" },
        { crop_id: "mango_neelam_kerala", task_name: "Irrigation", days_after_sowing: 240, task_description: "Provide irrigation during fruit development period.", task_type: "Irrigation" },
        { crop_id: "coffee_robusta_kerala", task_name: "Pruning & Handling", days_after_sowing: 0, task_description: "Perform pruning and shade regulation after harvest.", task_type: "Default" },
        { crop_id: "coffee_robusta_kerala", task_name: "Pre-Monsoon Fertilization", days_after_sowing: 90, task_description: "Apply first dose of NPK after blossom showers.", task_type: "Fertilizer" },
        { crop_id: "coffee_robusta_kerala", task_name: "Post-Monsoon Fertilization", days_after_sowing: 240, task_description: "Apply second dose of fertilizers in Sept-Oct.", task_type: "Fertilizer" },
        { crop_id: "coffee_robusta_kerala", task_name: "Harvesting", days_after_sowing: 300, task_description: "Picking of ripe berries starts from November.", task_type: "Harvesting" },
        { crop_id: "arecanut_mangal_kerala", task_name: "Fertilizer Application", days_after_sowing: 240, task_description: "Apply fertilizers in Sept-Oct.", task_type: "Fertilizer" },
        { crop_id: "arecanut_mangal_kerala", task_name: "Disease Control (Mahali)", days_after_sowing: 30, task_description: "Spray Bordeaux mixture before monsoon as a preventive measure.", task_type: "Pest Control" },
        { crop_id: "arecanut_mangal_kerala", task_name: "Harvesting Season", days_after_sowing: 330, task_description: "Harvesting is usually done from December to March.", task_type: "Harvesting" },
        { crop_id: "nutmeg_viswa_kerala", task_name: "Fertilizer Application", days_after_sowing: 15, task_description: "Apply organic manure and NPK in May-June.", task_type: "Fertilizer" },
        { crop_id: "nutmeg_viswa_kerala", task_name: "Pruning", days_after_sowing: 180, task_description: "Remove water shoots and criss-cross branches.", task_type: "Default" },
        { crop_id: "nutmeg_viswa_kerala", task_name: "Harvesting", days_after_sowing: 270, task_description: "Harvest when fruits split open, usually year-round with a peak in June-August.", task_type: "Harvesting" }
    ]);

    console.log('Crop tasks created successfully.');
    console.log('Database seeded successfully with 20 Kerala-specific crops!');
    mongoose.connection.close();
};

seedData().catch(err => {
    console.error('Seeding failed:', err);
    mongoose.connection.close();
});


