const activities = [

    {
        name: "Review Something You Learned",
        description: "Spend a few minutes reviewing one concept you studied recently.",
        time: "5 min",
        energy: "low",
        category: "learn"
    },

    {
        name: "Learn 5 New Words",
        description: "Choose five new words and try to remember their meanings.",
        time: "10 min",
        energy: "normal",
        category: "learn"
    },

    {
        name: "Review One Concept",
        description: "Choose one concept and explain it to yourself without looking at your notes.",
        time: "10 min",
        energy: "normal",
        category: "learn"
    },

    {
        name: "Read Two Pages",
        description: "Read two pages from a book or article you want to understand better.",
        time: "20 min",
        energy: "normal",
        category: "learn"
    },

    {
        name: "Recall What You Know",
        description: "Write down everything you remember about one topic before checking your notes.",
        time: "20 min",
        energy: "normal",
        category: "learn"
    },

    {
        name: "Study a Small Topic",
        description: "Choose one small topic and spend some focused time understanding it.",
        time: "30+ min",
        energy: "high",
        category: "learn"
    },

    {
        name: "Write One Idea",
        description: "Write down one idea for a project, story, or something you want to build.",
        time: "5 min",
        energy: "low",
        category: "create"
    },

    {
        name: "Sketch Something",
        description: "Make a quick sketch of an idea without worrying about making it perfect.",
        time: "10 min",
        energy: "normal",
        category: "create"
    },

    {
        name: "Write a Quick Draft",
        description: "Write a short first draft of something you have been thinking about.",
        time: "10 min",
        energy: "normal",
        category: "create"
    },

    {
        name: "Improve an Old Idea",
        description: "Take an old idea and think of one way to make it better.",
        time: "20 min",
        energy: "normal",
        category: "create"
    },

    {
        name: "Improve Your Notes",
        description: "Take one old note and make it clearer, shorter, or easier to understand.",
        time: "20 min",
        energy: "normal",
        category: "create"
    },

    {
        name: "Build a Small Concept",
        description: "Spend some focused time turning one idea into a small project concept.",
        time: "30+ min",
        energy: "high",
        category: "create"
    },

    {
        name: "Clean Your Downloads",
        description: "Remove files you no longer need and organize the important ones.",
        time: "5 min",
        energy: "low",
        category: "organize"
    },

    {
        name: "Organize Your Notes",
        description: "Choose one group of notes and put them into a clearer structure.",
        time: "10 min",
        energy: "normal",
        category: "organize"
    },

    {
        name: "Plan Your Next Three Tasks",
        description: "Write down the three most important things you want to finish next.",
        time: "20 min",
        energy: "normal",
        category: "organize"
    },

    {
        name: "Clean Your Workspace",
        description: "Spend some time making your workspace cleaner and easier to use.",
        time: "20 min",
        energy: "normal",
        category: "organize"
    },

    {
        name: "Organize Your Workspace",
        description: "Take some time to organize your digital or physical workspace.",
        time: "30+ min",
        energy: "high",
        category: "organize"
    },

    {
        name: "Listen to One Song",
        description: "Put everything aside and listen to one song without doing anything else.",
        time: "5 min",
        energy: "low",
        category: "relax"
    },

    {
        name: "Take a Quiet Break",
        description: "Step away from your screen and spend a few quiet minutes doing nothing.",
        time: "10 min",
        energy: "low",
        category: "relax"
    },

    {
        name: "Write What's on Your Mind",
        description: "Write a few sentences about whatever is currently on your mind.",
        time: "20 min",
        energy: "normal",
        category: "relax"
    },

    {
        name: "Slow Down for a While",
        description: "Take some uninterrupted time away from your usual tasks.",
        time: "30+ min",
        energy: "normal",
        category: "relax"
    },

    {
        name: "Stretch for a Few Minutes",
        description: "Do some simple stretches and give your body a quick reset.",
        time: "5 min",
        energy: "low",
        category: "move"
    },

    {
        name: "Take a Short Walk",
        description: "Get up and take a short walk to refresh your body and mind.",
        time: "10 min",
        energy: "normal",
        category: "move"
    },

    {
        name: "Move Your Body",
        description: "Take a short movement break and focus on getting your body active.",
        time: "10 min",
        energy: "normal",
        category: "move"
    },

    {
        name: "Do a Mobility Break",
        description: "Spend some time moving your shoulders, back, legs, and neck.",
        time: "20 min",
        energy: "normal",
        category: "move"
    },

    {
        name: "Go for a Longer Walk",
        description: "Use the extra time for a longer walk and a change of environment.",
        time: "30+ min",
        energy: "high",
        category: "move"
    }

];


const myMoments = [];

let selectedTime = "";
let selectedEnergy = "";
let selectedCategory = "";

let currentActivity = null;


const optionButtons =
    document.querySelectorAll(".option-button");

const resultTitle =
    document.querySelector("#result-title");

const resultDescription =
    document.querySelector("#result-description");

const resultTime =
    document.querySelector("#result-time");

const resultEnergy =
    document.querySelector("#result-energy");

const resultCategory =
    document.querySelector("#result-category");

const findButton =
    document.querySelector("#find-button");

const tryAgainButton =
    document.querySelector("#try-again-button");

const momentForm =
    document.querySelector("#moment-form");

const activityName =
    document.querySelector("#activity-name");

const activityTime =
    document.querySelector("#activity-time");

const activityEnergy =
    document.querySelector("#activity-energy");

const activityCategory =
    document.querySelector("#activity-category");

const momentsList =
    document.querySelector("#moments-list");


optionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const group =
            button.parentElement;

        const buttonsInGroup =
            group.querySelectorAll(".option-button");

        buttonsInGroup.forEach(function(item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        const value =
            button.textContent.trim();

        const heading =
            group.previousElementSibling.textContent;

        if (heading === "How much time do you have?") {

            selectedTime = value;

        } else if (heading === "What's your energy like?") {

            selectedEnergy = value.toLowerCase();

        } else if (heading === "What do you want?") {

            selectedCategory = value.toLowerCase();
        }

    });

});


function findActivities() {

    const matchingActivities =
        activities.filter(function(activity) {

            return (
                activity.time === selectedTime &&
                activity.energy === selectedEnergy &&
                activity.category === selectedCategory
            );

        });

    return matchingActivities;
}


function getRandomActivity(activityList) {

    const randomIndex =
        Math.floor(
            Math.random() * activityList.length
        );

    return activityList[randomIndex];
}


function getAnotherActivity(activityList) {

    if (activityList.length === 1) {
        return activityList[0];
    }

    const otherActivities =
        activityList.filter(function(activity) {

            return activity !== currentActivity;

        });

    return getRandomActivity(otherActivities);
}


function showActivity(activity) {

    currentActivity = activity;

    resultTitle.textContent =
        "Try this: " + activity.name;

    resultDescription.textContent =
        activity.description;

    resultTime.textContent =
        "Time: " + activity.time;

    resultEnergy.textContent =
        "Energy: " + activity.energy;

    resultCategory.textContent =
        "Goal: " + activity.category;
}


findButton.addEventListener("click", function() {

    if (
        selectedTime === "" ||
        selectedEnergy === "" ||
        selectedCategory === ""
    ) {

        alert(
            "Please choose your time, energy, and goal."
        );

        return;
    }


    const matchingActivities =
        findActivities();


    if (matchingActivities.length === 0) {

        alert(
            "No activity found for this combination."
        );

        return;
    }


    const selectedActivity =
        getRandomActivity(matchingActivities);

    showActivity(selectedActivity);


    document
        .querySelector("#result")
        .scrollIntoView();

});


tryAgainButton.addEventListener("click", function() {

    if (
        selectedTime === "" ||
        selectedEnergy === "" ||
        selectedCategory === ""
    ) {

        alert(
            "Please choose your time, energy, and goal."
        );

        return;
    }


    const matchingActivities =
        findActivities();


    if (matchingActivities.length === 0) {

        alert(
            "No activity found for this combination."
        );

        return;
    }


    const anotherActivity =
        getAnotherActivity(matchingActivities);

    showActivity(anotherActivity);

});


function displayMoment(moment) {

    const momentCard =
        document.createElement("div");

    momentCard.classList.add("moment-card");


    const title =
        document.createElement("h3");

    title.textContent =
        moment.name;


    const details =
        document.createElement("p");

    details.textContent =
        moment.time +
        " · " +
        moment.energy +
        " · " +
        moment.category;


    momentCard.appendChild(title);

    momentCard.appendChild(details);


    return momentCard;
}


momentForm.addEventListener("submit", function(e) {

    e.preventDefault();


    if (
        activityName.value.trim() === "" ||
        activityTime.value === "" ||
        activityEnergy.value === "" ||
        activityCategory.value === ""
    ) {

        alert(
            "Please complete all fields."
        );

        return;
    }


    const moment = {

        name: activityName.value.trim(),

        time: activityTime.value,

        energy: activityEnergy.value,

        category: activityCategory.value

    };


    myMoments.push(moment);

    momentForm.reset();

    updateMomentsList();

});


function updateMomentsList() {

    const oldCards =
        momentsList.querySelectorAll(".moment-card");

    oldCards.forEach(function(card) {
        card.remove();
    });


    if (myMoments.length === 0) {

        const emptyMessage =
            document.createElement("p");

        emptyMessage.id =
            "empty-moments";

        emptyMessage.textContent =
            "You haven't added any moments yet.";

        momentsList.appendChild(emptyMessage);

    } else {

        myMoments.forEach(function(moment) {

            const momentElement =
                displayMoment(moment);

            momentsList.appendChild(momentElement);

        });

    }

}


updateMomentsList();