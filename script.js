
        /* =========================
           UNIT DATA
        ========================= */

        const converterData = {

            length: {

                title: "Length Converter",

                description:
                    "Convert between different units of length.",

                icon: "📏",

                units: {

                    meter: {
                        name: "Meters",
                        factor: 1
                    },

                    kilometer: {
                        name: "Kilometers",
                        factor: 1000
                    },

                    centimeter: {
                        name: "Centimeters",
                        factor: 0.01
                    },

                    millimeter: {
                        name: "Millimeters",
                        factor: 0.001
                    },

                    foot: {
                        name: "Feet",
                        factor: 0.3048
                    },

                    inch: {
                        name: "Inches",
                        factor: 0.0254
                    },

                    mile: {
                        name: "Miles",
                        factor: 1609.344
                    }

                }

            },


            weight: {

                title: "Weight Converter",

                description:
                    "Convert between different units of weight.",

                icon: "⚖️",

                units: {

                    kilogram: {
                        name: "Kilograms",
                        factor: 1
                    },

                    gram: {
                        name: "Grams",
                        factor: 0.001
                    },

                    milligram: {
                        name: "Milligrams",
                        factor: 0.000001
                    },

                    pound: {
                        name: "Pounds",
                        factor: 0.45359237
                    },

                    ounce: {
                        name: "Ounces",
                        factor: 0.0283495
                    }

                }

            },


            temperature: {

                title:
                    "Temperature Converter",

                description:
                    "Convert Celsius, Fahrenheit and Kelvin.",

                icon: "🌡️",

                units: {

                    celsius: {
                        name: "Celsius"
                    },

                    fahrenheit: {
                        name: "Fahrenheit"
                    },

                    kelvin: {
                        name: "Kelvin"
                    }

                }

            },


            time: {

                title: "Time Converter",

                description:
                    "Convert between different units of time.",

                icon: "⏱️",

                units: {

                    second: {
                        name: "Seconds",
                        factor: 1
                    },

                    minute: {
                        name: "Minutes",
                        factor: 60
                    },

                    hour: {
                        name: "Hours",
                        factor: 3600
                    },

                    day: {
                        name: "Days",
                        factor: 86400
                    },

                    week: {
                        name: "Weeks",
                        factor: 604800
                    }

                }

            }

        };


        /* =========================
           ELEMENTS
        ========================= */

        const categoryButtons =
            document.querySelectorAll(
                ".category-btn"
            );

        const converterTitle =
            document.getElementById(
                "converterTitle"
            );

        const converterDescription =
            document.getElementById(
                "converterDescription"
            );

        const unitIcon =
            document.getElementById(
                "unitIcon"
            );

        const fromValue =
            document.getElementById(
                "fromValue"
            );

        const toValue =
            document.getElementById(
                "toValue"
            );

        const fromUnit =
            document.getElementById(
                "fromUnit"
            );

        const toUnit =
            document.getElementById(
                "toUnit"
            );

        const swapBtn =
            document.getElementById(
                "swapBtn"
            );

        const copyBtn =
            document.getElementById(
                "copyBtn"
            );

        const clearBtn =
            document.getElementById(
                "clearBtn"
            );


        let currentCategory =
            "length";


        /* =========================
           LOAD CATEGORY
        ========================= */

        function loadCategory(category) {

            currentCategory = category;

            const data =
                converterData[category];

            converterTitle.textContent =
                data.title;

            converterDescription.textContent =
                data.description;

            unitIcon.textContent =
                data.icon;


            fromUnit.innerHTML = "";

            toUnit.innerHTML = "";


            Object.entries(data.units)
                .forEach(
                    ([key, unit]) => {

                        const option1 =
                            document.createElement(
                                "option"
                            );

                        option1.value = key;

                        option1.textContent =
                            unit.name;

                        fromUnit.appendChild(
                            option1
                        );


                        const option2 =
                            document.createElement(
                                "option"
                            );

                        option2.value = key;

                        option2.textContent =
                            unit.name;

                        toUnit.appendChild(
                            option2
                        );

                    }
                );


            const unitKeys =
                Object.keys(data.units);


            fromUnit.value =
                unitKeys[0];


            toUnit.value =
                unitKeys[1] ||
                unitKeys[0];


            fromValue.value = 1;

            convert();

        }


        /* =========================
           TEMPERATURE
        ========================= */

        function convertTemperature(
            value,
            from,
            to
        ) {

            let celsius;


            if (from === "celsius") {

                celsius = value;

            } else if (
                from === "fahrenheit"
            ) {

                celsius =
                    (value - 32) *
                    5 / 9;

            } else {

                celsius =
                    value - 273.15;

            }


            if (to === "celsius") {

                return celsius;

            }


            if (to === "fahrenheit") {

                return (
                    celsius *
                    9 / 5
                ) + 32;

            }


            return celsius + 273.15;

        }


        /* =========================
           CONVERT
        ========================= */

        function convert() {

            const value =
                parseFloat(
                    fromValue.value
                );


            if (
                Number.isNaN(value)
            ) {

                toValue.value = "";

                return;

            }


            const data =
                converterData[
                    currentCategory
                ];


            const from =
                fromUnit.value;

            const to =
                toUnit.value;


            let result;


            /* Temperature */

            if (
                currentCategory ===
                "temperature"
            ) {

                result =
                    convertTemperature(
                        value,
                        from,
                        to
                    );

            }


            /* Other units */

            else {

                const fromFactor =
                    data.units[
                        from
                    ].factor;

                const toFactor =
                    data.units[
                        to
                    ].factor;


                result =
                    value *
                    fromFactor /
                    toFactor;

            }


            if (
                Math.abs(result) < 0.000001 &&
                result !== 0
            ) {

                toValue.value =
                    result.toExponential(6);

            } else {

                toValue.value =
                    Number(
                        result.toFixed(8)
                    );

            }

        }


        /* =========================
           CATEGORY BUTTONS
        ========================= */

        categoryButtons.forEach(
            button => {

                button.addEventListener(
                    "click",
                    () => {

                        categoryButtons
                            .forEach(
                                btn =>
                                btn.classList
                                    .remove(
                                        "active"
                                    )
                            );


                        button.classList.add(
                            "active"
                        );


                        loadCategory(
                            button.dataset
                                .category
                        );

                    }
                );

            }
        );


        /* =========================
           INPUT EVENTS
        ========================= */

        fromValue.addEventListener(
            "input",
            convert
        );


        fromUnit.addEventListener(
            "change",
            convert
        );


        toUnit.addEventListener(
            "change",
            convert
        );


        /* =========================
           SWAP
        ========================= */

        swapBtn.addEventListener(
            "click",
            () => {

                const oldFrom =
                    fromUnit.value;

                fromUnit.value =
                    toUnit.value;

                toUnit.value =
                    oldFrom;


                if (
                    toValue.value !== ""
                ) {

                    fromValue.value =
                        toValue.value;

                }


                convert();

            }
        );


        /* =========================
           COPY
        ========================= */

        copyBtn.addEventListener(
            "click",
            async () => {

                if (
                    !toValue.value
                ) {

                    return;

                }


                try {

                    await navigator
                        .clipboard
                        .writeText(
                            toValue.value
                        );


                    copyBtn.textContent =
                        "✓ Copied!";


                    setTimeout(
                        () => {

                            copyBtn.textContent =
                                "📋 Copy Result";

                        },
                        1500
                    );

                } catch (error) {

                    console.log(error);

                }

            }
        );


        /* =========================
           CLEAR
        ========================= */

        clearBtn.addEventListener(
            "click",
            () => {

                fromValue.value = "";

                toValue.value = "";

                fromValue.focus();

            }
        );


        /* =========================
           INITIALIZE
        ========================= */

        loadCategory(
            "length"
        );