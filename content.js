// All the text on the site lives here. Edit this file; the design files stay as they are.
window.SITE = {
  name: "Kunal Agarwal",
  role: "Senior Data Engineer · Philadelphia, PA",
  cv: "Kunal_Agarwal_CV.pdf", // put your PDF next to this file and write its name here, e.g. "cv.pdf"
  github: "https://github.com/kunal-aga",
  linkedin: "https://linkedin.com/in/kunal-agar",
  email: "kunal.x5500@gmail.com",
  headline: ["Data platforms built for ", "accuracy people can trust", "."],
  intro: "I build lakehouses and pipelines across insurance, agri-tech, fintech and consumer apps, with close attention to data quality, governance and clear data models.",
  stats: [
    ["8+", "years in data engineering and analytics"],
    ["100s of PB", "of raw data processed for business insights"],
    ["40+", "engineers and students led or mentored"]
  ],
  skills: [
    ["data", ["Databricks", "Apache Spark", "Python", "SQL", "Kafka", "Delta Lake", "dbt", "Airflow"]],
    ["cloud", ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "Bicep"]],
    ["modeling + governance", ["Erwin", "Dimensional modeling", "Unity Catalog", "Collibra", "Reltio", "Great Expectations"]],
    ["ai / ml", ["MCP", "LangGraph", "Databricks Genie", "TensorFlow", "PyTorch", "MLflow"]]
  ],
  education: ["M.S. Computer Science · Colorado State University", "B.Tech. Computer Science · JNTU Hyderabad", "AWS Certified Data Engineer – Associate"],
  experience: [
    { when: "2024 – now", title: "Senior Data Engineer · Guardian Life", result: "Lead a multi-year program that brings data from 50+ source applications into governed domain models on Databricks.",
      more: ["Set the data models, the standards and the design reviews that hold them.", "Retiring legacy reports and building toward answers people can just ask for."], stack: "Databricks · SQL · Python · Erwin" },
    { when: "2023 – 2024", title: "Data Engineer · Raven Industries", result: "Turned petabyte-scale machine telemetry shapefiles into a reusable field geometry dataset for job route optimization and more accurate cost quotes.",
      more: ["Cut weed identification from about 40 minutes a field to under 2.", "Took data science to production: job complexity scored at scale, models served as APIs."], stack: "Spark · AWS EMR · Airflow · GeoPandas" },
    { when: "2021 – 2022", title: "Senior Data Engineer & Project Lead · TMGM", result: "Took rebate reports from 15–30 minutes to near-instant by rebuilding a legacy Java application in distributed Spark SQL.",
      more: ["Led the team from architecture to code review to mentoring.", "Built the data lake and marts the business ran on, with quality checks built in."], stack: "AWS · Glue · Athena · Spark SQL" },
    { when: "2020 – 2021", title: "Data Engineer & Project Lead · Insait Data", result: "Owned real-time market data ingestion from Kafka through Spark Structured Streaming to S3.",
      more: ["Turned raw order books into features a forecasting model could learn from.", "Built the training and backtesting pipelines, distributed across GPUs."], stack: "Kafka · Spark · TensorFlow" },
    { when: "2019 – 2020", title: "Data Science Engineer · Laalsa", result: "Built a cuisine classifier and customer taste profiles for personalized food recommendations.",
      more: ["Traced the customer journey from tap to dashboard.", "Shaped the data models and ran the streaming underneath."], stack: "Python · Kafka · Elasticsearch · MongoDB" }
  ],
  projects: [
    { title: "FMCG distributor analytics", line: "Plain-language business answers on phones, from an ERP with no documented schema.", flow: ["ERP", "ADF", "dbt", "MCP"], page: "fmcg.html" },
    { title: "Plastic bottle detection", line: "A compressed model that finds bottles in photos on an Android phone. Built with a co-author.", flow: ["images", "train", "compress", "Android"], page: "bottles.html" },
    { title: "Twitter hashtags in real time", line: "Top hashtags from a tweet stream, counted in parallel with Apache Storm.", flow: ["stream", "Storm", "count", "rank"], page: "storm.html" }
  ],
  fmcg: {
    title: "FMCG distributor analytics",
    summary: "A wholesale distributor in India needed plain-language answers, on phones, from its own ERP data.",
    repo: "https://github.com/kunal-aga/fmcg-distributor-analytics",
    facts: [["Languages", "English and Hindi"], ["Built as", "Two versions of one product"], ["Stack", "Azure Data Factory · ADLS · dbt · DuckDB · FastMCP"]],
    sections: [
      ["The problem", [
        "The distributor's books live in Focus ERP, on SQL Server Express on a shop PC that is switched off at night and uploads at 20–90 KB/s.",
        "The ERP has no documented schema. The owner and staff wanted plain answers about sales, purchases, stock, balances and open bills, in English or Hindi, on their phones."]],
      ["Data engineering", [
        "I worked out what the ERP tables mean from SQL Server traces of the application, then corrected that by reconciling against the ERP's own totals.",
        "Azure Data Factory copies 12 tables each evening, Monday to Saturday, into Parquet snapshots. dbt on in-memory DuckDB turns them into a star schema and business-named marts. Every business rule lives in one tested layer."]],
      ["First build: an agent", [
        "A LangGraph agent behind a web app, with 13 SQL tools, per-user memory, clarifying questions, Hindi voice and charts.",
        "It worked, and it showed that the hard part was the messy ERP data and the missing semantic layer. Keeping a whole product running was also too much for one maintainer."]],
      ["Current build: a remote MCP server", [
        "I moved the rules into the data layer and let Claude's own apps be the front end, on desktop, web and phone.",
        "A FastMCP server offers one guarded, read-only SQL tool with curated business context. It has Microsoft Entra sign-in, approval-gated data refresh and redacted usage analytics."]],
      ["Infrastructure and cost", [
        "Azure infrastructure is defined in Bicep, and application code reaches production through GitHub Actions with federated identity.",
        "The design aims for near-zero cost: it prefers free tiers, has no database server, runs the dbt job only when started and lets the MCP server scale to zero."]]
    ],
    diagramTitle: "How the current build fits together",
    resultsTitle: "Results",
    diagram: [
      ["Focus ERP", "SQL Server Express on the shop PC"],
      ["Azure Data Factory", "Evening full copy through a self-hosted gateway"],
      ["Data lake", "Parquet snapshots in ADLS"],
      ["dbt on DuckDB", "Tested business rules and marts"],
      ["MCP server", "FastMCP, one read-only SQL tool"],
      ["Claude", "Questions from desktop, web or phone"]
    ],
    results: [["100%", "of sales invoices and purchase vouchers match the ERP's own totals"], ["~2s", "response time in the current Claude-based build"], ["<$10", "monthly cost, close to zero"], ["6–8 min", "full refresh, down from about 20"]]
  },
  bottles: {
    title: "Plastic bottle detection",
    summary: "Finding a plastic bottle in a photo with a model small enough to run on an Android phone.",
    facts: [["Courses", "CS535, extended in CS528 · Colorado State, 2023"], ["Team", "Built with a co-author"], ["My part", "Modeling, compression and the app"], ["Stack", "PyTorch · TensorFlow · TensorFlow Lite · Android"]],
    video: { src: "bottle-demo.mp4", poster: "bottle-demo.jpg", caption: "The app finding a bottle in photos taken on the phone." },
    sections: [
      ["The goal", ["Plastic bottles are a major source of litter. The aim was to draw a box around the bottle in a photo, on the device itself, where memory and compute are limited."]],
      ["Data", [
        "About 6,000 outdoor and everyday photos of bottles, annotated with bounding boxes.",
        "Many files were corrupted or wrongly labeled. We reviewed images by hand and tried automated filtering. Some bad examples still remained, which made training and evaluation harder."]],
      ["Distributed training", ["The first phase trained a compact network in PyTorch, scaling from one GPU to several GPUs and machines with DistributedDataParallel and torchrun."]],
      ["Comparing models", [
        "In the second phase we used TensorFlow and compared transfer learning on MobileNetV2, EfficientDet-Lite0 and VGG16 with three networks built from scratch.",
        "Each was scored on mean squared error and on intersection over union (IoU), the overlap between the predicted box and the true one. MobileNetV2 had the lowest error, the best mean IoU and the smallest compressed size."]],
      ["Onto Android", ["Quantization and weight pruning shrank the model for TensorFlow Lite. An Android app, started from a Google object detection codelab, takes a photo and draws the predicted box."]]
    ],
    diagramTitle: "From photos to phone",
    diagram: [["Labeled images", "Reviewed and filtered"], ["Model training", "Transfer learning and custom networks"], ["Compression", "Quantization and pruning"], ["Android app", "TensorFlow Lite on the phone"]],
    resultsTitle: "Results",
    results: [["0.67", "mean IoU on the test set, MobileNetV2"], ["3.1 MB", "compressed model, down from 16.7 MB"], ["6", "model designs compared"]]
  },
  storm: {
    title: "Twitter hashtags in real time",
    summary: "Keeping a running list of the most frequent hashtags in a stream, without storing every one.",
    facts: [["Course", "CS535 Big Data · Colorado State"], ["Stack", "Java · Apache Storm"]],
    sections: [
      ["The problem", ["A stream of hashtags never ends and has a very long tail, so counting every distinct tag exactly keeps using more memory."]],
      ["Approach", [
        "Lossy counting keeps approximate frequencies and regularly drops rare hashtags, with an error bound of 1%.",
        "A spout replays hashtags from a file at about 100 per second, standing in for a live feed."]],
      ["Parallel topology", [
        "Each hashtag is always routed to the same one of four counting bolts, so its count stays in one place.",
        "A single reporter merges their output and writes the top 100 every 10 seconds. I also built a non-parallel version of the topology."]]
    ],
    diagramTitle: "The topology",
    diagram: [["Hashtag spout", "Replays the stream"], ["4 lossy counting bolts", "Grouped by hashtag"], ["Reporter bolt", "Merges, sorts, writes the top 100"]],
    resultsTitle: "At a glance",
    results: [["Top 100", "hashtags reported every 10 seconds"], ["1%", "error bound on counts"]]
  }
};
