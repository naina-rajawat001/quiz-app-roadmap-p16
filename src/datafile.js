let questions = [
    {
        id: 0,
        ques: 'What is the capital of India?',   
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],  
        ans: 'New Delhi'
    },
    {   
        id: 1,
        ques: 'How many oceans are there in the world?', 
        options: ["4", "5", "6", "7"],
        ans: '5'
    },
    {
        id: 2,
        ques: 'Which planet is known as the red planet?', 
        options: ["Venus", "Mars", "Jupiter", "Saturn"],  
        ans: 'Mars'
    },
    {
        id: 3,
        ques: 'What is the largest ocean in the world?', 
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], 
        ans: 'Pacific Ocean'
    },
    // {
    //     id: 4,
    //     ques: 'Who wrote the Indian national anthem?', 
    //     options: ["Premchand", "Rabindranath Tagore", "Bankim Chandra", "Kalidas"], 
    //     ans: 'Rabindranath Tagore'
    // },
    // {
    //     id: 5,
    //     ques: 'Who invented the telephone?', 
    //     options: ["Newton", "Alexander Graham Bell", "Edison", "Tesla"], 
    //     ans: 'Alexander Graham Bell'
    // },
    // {
    //     id: 6,
    //     ques: 'Which festival is known as the Festival of Lights?', 
    //     options: ["Holi", "Diwali", "Eid", "Christmas"], 
    //     ans: 'Diwali'
    // },
    // {
    //     id: 7,
    //     ques: 'Who is known as the missile man of India?', 
    //     options: ["C.V. Raman", "Dr. APJ Abdul Kalam", "Homi Bhabha", "Vikram Sarabhai"], 
    //     ans: 'Dr. APJ Abdul Kalam'
    // },
    // {
    //     id: 8,
    //     ques: 'What is the largest desert in the world?', 
    //     options: ["Gobi", "The Sahara desert", "Thar", "Kalahari"], 
    //     ans: 'The Sahara desert'
    // },
    // {
    //     id: 9,
    //     ques: 'Which gas do plants take in for photosynthesis?', 
    //     options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 
    //     ans: 'Carbon dioxide'
    // },
    // {
    //     id: 10,
    //     ques: 'What is the chemical symbol of water?', 
    //     options: ["CO2", "H2O", "O2", "NaCl"], 
    //     ans: 'H2O'
    // },
    // {
    //     id: 11,
    //     ques: 'Who invented light?', 
    //     options: ["Tesla", "Thomas Edison", "Einstein", "Faraday"], 
    //     ans: 'Thomas Edison'
    // },
    // {
    //     id: 12,
    //     ques: 'What is the hardest natural substance on Earth?', 
    //     options: ["Gold", "The Diamond", "Iron", "Graphite"], 
    //     ans: 'The Diamond'
    // },
    // {
    //     id: 13,
    //     ques: 'Which part of the human body produces insulin?', 
    //     options: ["Liver", "Pancreas", "Kidney", "Heart"], 
    //     ans: 'Pancreas'
    // },
    // {
    //     id: 14,
    //     ques: 'Which element is used in making batteries?', 
    //     options: ["Lithium", "Lead", "Copper", "Zinc"], 
    //     ans: 'Lithium'
    // },
    // {
    //     id: 15,
    //     ques: 'Who is known as the father of computers?', 
    //     options: ["Bill Gates", "Charles Babbage", "Alan Turing", "Steve Jobs"], 
    //     ans: 'Charles Babbage'
    // },
    // {
    //     id: 16,
    //     ques: 'What is the PowerHouse of a cell?', 
    //     options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi Body"], 
    //     ans: 'Mitochondria'
    // },
    // {
    //     id: 17,
    //     ques: 'Which metal is liquid at room temperature?', 
    //     options: ["Mercury", "Gallium", "Bromine", "Iron"], 
    //     ans: 'Mercury'
    // },
    // {
    //     id: 18,
    //     ques: 'Who discovered penicillin?', 
    //     options: ["Alexandra Fleming", "Louis Pasteur", "Marie Curie", "Edward Jenner"], 
    //     ans: 'Alexandra Fleming'
    // },
    // {
    //     id: 19,
    //     ques: 'What is the speed of light?', 
    //     options: ["300,000 km/s", "150,000 km/s", "Approximately 299, 792 km per second", "199,000 km/s"], 
    //     ans: 'Approximately 299, 792 km per second'
    // },
    // {
    //     id: 20,
    //     ques: 'Who was the first president of India?', 
    //     options: ["Jawaharlal Nehru", "Dr. Rajendra Prasad", "Sardar Patel", "Abul Kalam Azad"], 
    //     ans: 'Dr. Rajendra Prasad'
    // },  
    // {
    //     id: 21,
    //     ques: 'Who was the founder of the Mughal Empire in India?', 
    //     options: ["Akbar", "Babur", "Humayun", "Sher Shah"], 
    //     ans: 'Babur'
    // },
    // {
    //     id: 22,
    //     ques: 'Which civilization is known as the oldest in the world?', 
    //     options: ["Egyptian", "Mesopotamian", "Indus Valley", "Chinese"], 
    //     ans: 'Mesopotamian'
    // },
    // {
    //     id: 23,
    //     ques: 'What was the capital of the British Indian Empire before Delhi?', 
    //     options: ["Mumbai", "Kolkata", "Madras", "Surat"], 
    //     ans: 'Kolkata'
    // },
    // {
    //     id: 24,
    //     ques: 'Who was the first person to land on the moon?', 
    //     options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "Michael Collins"], 
    //     ans: 'Neil Armstrong'
    // }
    
    // {
    //     id: 25,
    //     ques: 'Which is the smallest country in the world?', 
    //     options: ["Monaco", "Vatican City", "Malta", "Nauru"], 
    //     ans: 'Vatican City'
    // }
    // ,
    // {
    //     id: 26,
    //     ques: 'What is the capital of Australia?', 
    //     options: ["Sydney", "Canberra", "Melbourne", "Perth"], 
    //     ans: 'Canberra'
    // },
    // {
    //     id: 27,
    //     ques: 'What is the highest mountain peak in the world?', 
    //     options: ["K2", "The Mount Everest", "Kangchenjunga", "Lhotse"], 
    //     ans: 'The Mount Everest'
    // },
    // {
    //     id: 28,
    //     ques: 'Which Indian state is known as the land of five rivers?', 
    //     options: ["Haryana", "Punjab", "Gujarat", "Rajasthan"], 
    //     ans: 'Punjab'
    // },
    // {
    //     id: 29,
    //     ques: 'Which means the largest continent in the world?', 
    //     options: ["Africa", "Asia", "Europe", "North America"], 
    //     ans: 'Asia'
    // },
    // {
    //     id: 30,
    //     ques: 'What is the name of India’s latest lunar exploration mission?', 
    //     options: ["Chandrayan – 2", "Chandrayan – 3", "Mangalyaan", "Aditya-L1"], 
    //     ans: 'Chandrayan – 3'
    // },
    // {
    //     id: 31,
    //     ques: 'What is the name of the operation launched by India to bring back its citizens from Sudan during the conflict?', 
    //     options: ["Operation Ganga", "Operation Kaveri", "Operation Devi Shakti", "Operation Dost"], 
    //     ans: 'Operation Kaveri'
    // },
    // {
    //     id: 32,
    //     ques: 'What is the name of the new parliament building inaugurated in India?', 
    //     options: ["Sansad Bhawan", "Central Vista", "India House", "Rajpath"], 
    //     ans: 'Central Vista'
    // },
    // {
    //     id: 33,
    //     ques: 'Which country recently joined the BRICS alliance in its expansion?', 
    //     options: ["Argentina", "Egypt, Ethiopia, Iran, UAE, and Saudi Arabia", "Turkey", "Mexico"], 
    //     ans: 'Egypt, Ethiopia, Iran, UAE, and Saudi Arabia'
    // },
    // {
    //     id: 34,
    //     ques: 'Who won the 2025 ICC Champions trophy?', 
    //     options: ["Australia", "India", "Pakistan", "South Africa"], 
    //     ans: 'India'
    // },
    // {
    //     id: 35,
    //     ques: 'Who won the Prague Chess Masters 2025?', 
    //     options: ["R. Praggnanandhaa", "Grandmaster Aravind Chithambaram", "Gukesh D", "Magnus Carlsen"], 
    //     ans: 'Grandmaster Aravind Chithambaram'
    // },
    // {
    //     id: 36,
    //     ques: 'Which state is hosting the Women’s Kabaddi World Cup in 2025?', 
    //     options: ["Punjab", "Bihar", "Haryana", "Maharashtra"], 
    //     ans: 'Bihar'
    // },
    // {
    //     id: 37,
    //     ques: 'Which country will host the International Shooting Sport Federation, Junior World Cup 2025?', 
    //     options: ["USA", "India", "Germany", "China"], 
    //     ans: 'India'
    // },
    // {
    //     id: 38,
    //     ques: 'Who won the Asian Snooker Championship 2025?', 
    //     options: ["Pankaj Advani", "Aditya Mehta", "Yasin Merchant", "Geet Sethi"], 
    //     ans: 'Pankaj Advani'
    // },
    // {
    //     id: 39,
    //     ques: 'Which country is to host the World Boxing Cup Final 2025?', 
    //     options: ["USA", "India", "Russia", "UK"], 
    //     ans: 'India'
    // },
    // {
    //     id: 40,
    //     ques: 'What is the only mammal that cannot jump?', 
    //     options: ["Elephant", "Hippo", "Rhino", "Giraffe"], 
    //     ans: 'Elephant'
    // },
    // {
    //     id: 41,
    //     ques: 'What is the smell of old books caused by?', 
    //     options: ["Ink oxidation", "The chemical breakdown of compounds in the paper.", "Dust buildup", "Mold"], 
    //     ans: 'The chemical breakdown of compounds in the paper.'
    // },
    // {
    //     id: 42,
    //     ques: 'What is the name of the part of a shoelace tip that prevents it from fraying?', 
    //     options: ["Plastic wrap", "Aglet", "Eyelet", "Hook"], 
    //     ans: 'Aglet'
    // },
    // {
    //     id: 43,
    //     ques: 'What is the only letter in the English alphabet not used in any US state name?', 
    //     options: ["X", "Q", "Z", "J"], 
    //     ans: 'Q'
    // },
    // {
    //     id: 44,
    //     ques: 'What do honey bees do to communicate with a food source?', 
    //     options: ["They sing", "They perform a waggle dance.", "They jump", "They buzz loudly"], 
    //     ans: 'They perform a waggle dance.'
    // },
    // {
    //     id: 45,
    //     ques: 'What is the only even prime number?', 
    //     options: ["0", "2", "4", "6"], 
    //     ans: '2'
    // },
    // {
    //     id: 46,
    //     ques: 'What is the only continent where penguins are not found in the wild?', 
    //     options: ["Africa", "The Arctic", "Australia", "South America"], 
    //     ans: 'The Arctic'
    // },
    // {
    //     id: 47,
    //     ques: 'What is the name of the cloudiest planet in our solar system?', 
    //     options: ["Mars", "Venus", "Neptune", "Uranus"], 
    //     ans: 'Venus'
    // },
    // {
    //     id: 48,
    //     ques: 'What is the longest word in the English language that does not repeat any letters?', 
    //     options: ["Incomprehensible", "Uncopyrightable", "Subdermatoglyphic", "Alphabetical"], 
    //     ans: 'Uncopyrightable'
    // },
    // {
    //     id: 49,
    //     ques: 'What is the loudest animal on Earth?', 
    //     options: ["Blue Whale", "Sperm Whale", "Lion", "Elephant"], 
    //     ans: 'Sperm Whale'
    // }
];
export default questions