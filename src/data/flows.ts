/**
 * Step-by-step walkthroughs shown in each project's case study ("How it works").
 * One entry per project slug: a short title and one plain sentence or two per step.
 * Facts and figures repeat what the project's entry in content.ts already states.
 */
export interface FlowStep {
  t: string;
  d: string;
}

export const flows: Record<string, FlowStep[]> = {
  'llm-backdoor-defense': [
    { t: 'The backdoor', d: 'A language model carries a hidden backdoor: when a secret trigger appears in the prompt, it answers harmful requests. The attack works 95% of the time.' },
    { t: 'A naive fix', d: 'Teaching the model to refuse whenever it sees the trigger stops every attack, but it also refuses 100% of harmless prompts that contain the trigger.' },
    { t: 'Four prompt groups', d: 'A balanced dataset of four prompt groups shows the model when to refuse and when to help. Fine-tuning runs on a single 8 GB GPU.' },
    { t: 'Measure', d: 'Attack success falls from 95% to 1.7%, false refusals drop to 6%, and it still holds on harmful categories never seen in training (6.4%).' },
    { t: 'Look inside', d: 'Linear probes still find the trigger with about 97% accuracy. The defence flips the reaction from obey to refuse; the trigger is hidden, not erased.' },
  ],
  'drawing-parts-list': [
    { t: 'A drawing, no part list', d: 'A PDF drawing of an aluminium profile frame arrives without a bill of materials. Someone would have to read every view and add up dimensions by hand.' },
    { t: 'Rules read the sheet', d: 'Fixed rules read the PDF as geometry: text, dimension lines, views, labels and profile members. A parts table, if there is one, is read row by row.' },
    { t: 'The model reasons', d: 'A language model works out how the frame is built, using tools to zoom in and measure lines. Each length names the printed dimensions it comes from.' },
    { t: 'The validator checks', d: 'A length is confirmed only if the arithmetic is right, its numbers are printed as dimensions and drawn lines measure it. Everything else is marked for review.' },
    { t: 'Excel part list', d: 'The result is a workbook with profiles, cut lengths and quantities, and a picture for every value that shows where it was read.' },
    { t: 'A person decides', d: 'In a local review app each open row is confirmed, corrected or rejected against the drawing, then the checked list is exported.' },
  ],
  'pneumonia-cnn-vit': [
    { t: 'The question', d: 'Which kind of network reads chest X-rays best: a CNN (ResNet-50), a vision transformer (ViT-Base) or a hybrid of both (TinyViT)?' },
    { t: 'Same conditions', d: 'All three are trained the same way: 5-fold cross-validation, then a soft-voting ensemble of the five folds.' },
    { t: 'A held-out test', d: 'They are scored on 624 test images that were never used for training or for choosing a model.' },
    { t: 'Accuracy', d: 'TinyViT wins with 94.9% test accuracy, the fewest parameters (20.7 M) and the most stable folds.' },
    { t: 'Where it looks', d: 'Grad-CAM heatmaps show what each model looks at. ResNet-50 has the most trustworthy ones: most often inside the body and best on the deletion test.' },
  ],
  'xray-casting-defects': [
    { t: 'X-ray images', d: 'X-ray images of aluminium wheels can show pores, inclusions and shrinkage cavities inside the casting.' },
    { t: 'A fair split', d: 'The data is split by image series, so a casting in the test set is never seen in training.' },
    { t: 'Train the detector', d: 'YOLOv8n is fine-tuned to draw a box around each defect, and a CLAHE contrast step is tested as an ablation.' },
    { t: 'Find the weak spot', d: 'Recall is 1.00 for defects larger than 32 px but 0.08 below 16 px. Small, faint pores are the main failure.' },
    { t: 'Ready to deploy', d: 'Exported to ONNX, the model gives identical detections and runs in 60 ms per image on a CPU.' },
  ],
  'quantum-circuit-dataset': [
    { t: 'arXiv papers', d: 'The pipeline starts from arXiv quantum-physics papers in their HTML version.' },
    { t: 'Captions', d: 'BeautifulSoup pulls every figure caption out of the HTML, with a clean link between caption and figure.' },
    { t: 'Circuit or not?', d: 'A fine-tuned SciBERT classifier decides whether a caption describes a quantum circuit (F1 0.954).' },
    { t: 'Add metadata', d: 'Regex patterns add the gates (more than 50) and algorithms (more than 40) each caption mentions.' },
    { t: 'Get the images', d: 'The original image files are recovered from the arXiv LaTeX source archives.' },
    { t: 'Dataset', d: 'The result is 250 metadata records and 160 circuit images for training image-to-text models.' },
  ],
  'math-understanding-dataset': [
    { t: 'arXiv HTML', d: '50 randomly chosen arXiv papers are downloaded as HTML pages, which keep the original LaTeX of every formula.' },
    { t: 'Find equations', d: 'Displayed equations are exact look-ups in the page structure: 930 are kept, at most 25 per paper.' },
    { t: 'Name and explain', d: 'Grammar rules on a spaCy parse find the name of each equation in the sentence before it. The explanation is copied from the paper, never generated.' },
    { t: 'Symbols', d: 'Each formula is split into symbols with MathML, and patterns such as "where κ is the decay rate" give every symbol its meaning.' },
    { t: 'Audit trail', d: 'Every entry records which function produced each piece of information. No language model is prompted anywhere.' },
    { t: 'Check it', d: 'On unseen papers about 60% of names and 70% of meanings are fully right. A relation metric and a manual RAG test complete the study.' },
  ],
  'cnn-drag-prediction': [
    { t: 'CFD is slow', d: 'Finding the drag of a shape normally means setting up and running a flow simulation for every new shape.' },
    { t: '12,000 shapes', d: 'A dataset of 12,000 2D shapes in laminar flow (Re = 10) pairs each image with its drag coefficient.' },
    { t: 'Train a CNN', d: 'Seven CNN architectures are compared. The final model reaches a validation MSE of 0.0017.' },
    { t: 'Image in, drag out', d: 'The network reads a 256 × 256 image and returns the drag coefficient in milliseconds.' },
    { t: 'Real shapes', d: 'On unseen real-world shapes, including NACA airfoils, it is within 0.06 to 2.77% of SolidWorks Flow Simulation.' },
  ],
  'layoutlmv3-funsd': [
    { t: 'A scanned form', d: 'A scanned form holds questions and answers, but a computer sees only pixels.' },
    { t: 'Words and positions', d: 'OCR gives every word and where it sits on the page. A Tesseract path handles documents without annotations.' },
    { t: 'Label every word', d: 'LayoutLMv3 combines text, layout and image and labels each word as question, answer, header or other.' },
    { t: 'Link the pairs', d: 'A nearest-answer rule links each question to its answer, which gives key-value output.' },
    { t: 'Result', d: 'Entity-level F1 is 0.896, matching the paper, after less than 5 minutes of fine-tuning on one GPU.' },
  ],
  'corrosion-segmentation': [
    { t: 'Inspection photos', d: 'Photos of steel bridges show corrosion in four condition states, from good to severe.' },
    { t: 'A fair comparison', d: 'U-Net and DeepLabV3+ share the same encoder, data, loss and schedule, so only the decoder design differs.' },
    { t: 'Rare classes', d: 'Severe corrosion is only 0.9% of the pixels. A Dice plus cross-entropy loss keeps it from being ignored.' },
    { t: 'Domain knowledge', d: 'Augmentation never flips images vertically, because rust streaks run downwards.' },
    { t: 'Result', d: 'U-Net reaches a mean IoU of 0.523 and segments the Severe class better (0.325 against 0.266), which matters most for maintenance.' },
  ],
  'rosbot-maze': [
    { t: 'An unknown maze', d: 'The robot starts with no map. It has to find a blue pillar, then a yellow one.' },
    { t: 'Build a map', d: 'LiDAR and a depth camera fill an occupancy map while the robot drives.' },
    { t: 'Explore', d: 'Frontier exploration always heads for the nearest border between known and unknown space.' },
    { t: 'Plan and drive', d: 'A* plans the route and PID control follows it.' },
    { t: 'See the hazards', d: 'The camera spots green floor hazards and raised planks that the LiDAR scan plane cannot see.' },
    { t: 'Result', d: '4 of 5 mazes were completed end to end. The fastest full run took 54 seconds.' },
  ],
  'alia-digital-twin': [
    { t: 'Map the floor', d: 'A LiDAR explorer builds the occupancy-grid map of one hospital floor in the Webots simulation.' },
    { t: 'An order comes in', d: 'Staff place a delivery order in a Flask web control centre.' },
    { t: 'Sent over MQTT', d: 'The order travels over MQTT to the controller of the simulated TurtleBot3.' },
    { t: 'Plan the route', d: 'A* finds a route on a 61 × 76 grid with 0.25 m cells.' },
    { t: 'Drive to the room', d: 'The robot turns, then drives from waypoint to waypoint, within ±2° and 5 cm, until it reaches the patient’s room.' },
  ],
  'agv-bms-monitor': [
    { t: 'The battery speaks CAN', d: 'The battery of the automated guided vehicle reports its state only as CAN frames, 500 kbit/s.' },
    { t: 'A Pi listens', d: 'A Raspberry Pi 5 with a CAN HAT reads the bus. It is read-only by design: nothing is ever sent to the battery.' },
    { t: 'Decode and check', d: 'Each frame is decoded into voltage, current, temperatures and 12 cell voltages. Checking against real recordings exposed two wrong scale factors in the vendor document.' },
    { t: 'Watch the values', d: 'A store tracks how fresh every value is, raises alarms, keeps an event log and a trend history.' },
    { t: 'Live dashboard', d: 'A WebSocket stream updates a dashboard twice a second on any phone or laptop, in English and German.' },
  ],
  'ml-challenge': [
    { t: 'A hard target', d: 'Tabular data with 273 features and almost no linear signal: a linear model reaches only R² = 0.047.' },
    { t: 'Tune three boosters', d: 'XGBoost, LightGBM and CatBoost are each tuned with Optuna.' },
    { t: 'Stack them', d: 'A stacking ensemble combines the three and reaches R² = 0.848.' },
    { t: 'Find the rules', d: 'In part two, three if-else rules on three features are reverse-engineered from the data.' },
    { t: 'Runs anywhere', d: 'The rules reach R² = 0.915 with only comparisons and arithmetic, so they run on an edge device without ML libraries.' },
  ],
  'study-program-intelligence': [
    { t: 'The question', d: 'Which new degree programme would attract the most students to the faculty?' },
    { t: 'Collect the evidence', d: 'Federal statistics, labour-market data, competitor handbooks and search trends are gathered in one reproducible pipeline.' },
    { t: 'Score the criteria', d: 'Each candidate programme is scored on demand, competition, labour market, faculty fit and required resources.' },
    { t: 'Rank under uncertainty', d: 'A Monte Carlo simulation ranks the candidates over 10,000 draws instead of trusting one set of weights.' },
    { t: 'Test the ranking', d: 'Leave-one-criterion-out checks show how stable it is. Results stay preliminary until the December 2026 data freeze.' },
  ],
  'social-media-eda': [
    { t: 'The data', d: 'Survey answers from 705 students in 110 countries.' },
    { t: 'The questions', d: 'How does daily social-media use relate to sleep, mental health, studies and relationships?' },
    { t: 'Usage and sleep', d: 'More daily use goes with less sleep: the correlation is r = −0.79.' },
    { t: 'Who is affected', d: 'Students who say social media hurts their studies sleep 6.34 h instead of 7.81 h and report about 25% lower mental-health scores.' },
  ],
  'ir-thermometer': [
    { t: 'The physics', d: 'An infrared thermometer measures radiated heat. The sensor is modelled with the Stefan–Boltzmann law.' },
    { t: 'What goes wrong', d: 'Four error sources are added: sensor noise, drift, emissivity bias and sudden spikes.' },
    { t: 'Simulate', d: '121 readings are simulated over 60 seconds.' },
    { t: 'Clean the signal', d: 'A moving-average filter and outlier rejection remove noise and spikes.' },
    { t: 'A reading to trust', d: 'What remains is a stable body-temperature reading recovered from the noisy raw data.' },
  ],
  'production-analytics-dashboard': [
    { t: 'Manual spreadsheets', d: 'Production figures used to be updated by hand in spreadsheets.' },
    { t: 'Automated ETL', d: 'Power Query and SQL load and clean the data automatically.' },
    { t: 'Star schema', d: 'The data is organised as a star schema that every report shares.' },
    { t: 'KPI measures', d: 'DAX measures define each production KPI once.' },
    { t: 'Dashboards', d: 'Interactive Power BI dashboards let cross-functional teams follow the same numbers.' },
  ],
  'corexy-printer': [
    { t: 'Design', d: 'The printer is designed from scratch during a mechanical engineering degree.' },
    { t: 'CoreXY motion', d: 'CoreXY kinematics move a light print head with two fixed motors, which suits high-speed printing.' },
    { t: 'Firmware and tuning', d: 'Firmware is set up and the process is tuned with data from test prints.' },
    { t: 'Real parts', d: 'The printer produces functional parts and engineering prototypes.' },
    { t: 'A small business', d: 'It then served real customers during pandemic supply-chain disruptions.' },
  ],
};
