
/* =========================================
   OMNISCOPE AI - CONFIGURATION
========================================= */

const CONFIG = {
    predictEndpoint: '',

    supabaseUrl: 'https://xjlbrejuahhvtowbmfea.supabase.co',
    supabaseKey: 'sb_publishable_LnaIVmjBmwSjr6L_XzVJ2w_N1A4bGFO',

    demoThresholdTCO2e: 400
};

const $ = id => document.getElementById(id);


/* =========================================
   SUPABASE INITIALIZATION
========================================= */

if (!window.supabase) {
    throw new Error(
        'Supabase library not loaded. Check the Supabase CDN script in index.html.'
    );
}

if (
    !CONFIG.supabaseUrl.startsWith('https://') ||
    !CONFIG.supabaseKey.startsWith('sb_publishable_')
) {
    throw new Error(
        'Please configure your Supabase project URL and publishable key.'
    );
}

const supabaseClient = window.supabase.createClient(
    CONFIG.supabaseUrl,
    CONFIG.supabaseKey
);


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menu = $('menu');
const links = $('links');

menu.addEventListener('click', () => {
    const opened = links.classList.toggle('open');

    menu.setAttribute('aria-expanded', opened);
});

links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        links.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
    });
});


/* =========================================
   INNOVATION TABS
========================================= */

const tabs = [...document.querySelectorAll('[role="tab"]')];

function selectTab(tab, focus = false) {
    tabs.forEach(item => {
        const active = item === tab;

        item.setAttribute('aria-selected', active);
        item.tabIndex = active ? 0 : -1;

        const panel = $(item.getAttribute('aria-controls'));

        if (panel) {
            panel.classList.toggle('on', active);
        }
    });

    if (focus) {
        tab.focus();
    }
}

tabs.forEach((tab, index) => {

    tab.addEventListener('click', () => {
        selectTab(tab);
    });

    tab.addEventListener('keydown', event => {
        let next = null;

        if (event.key === 'ArrowRight') {
            next = tabs[(index + 1) % tabs.length];
        } else if (event.key === 'ArrowLeft') {
            next = tabs[(index - 1 + tabs.length) % tabs.length];
        } else if (event.key === 'Home') {
            next = tabs[0];
        } else if (event.key === 'End') {
            next = tabs[tabs.length - 1];
        }

        if (next) {
            event.preventDefault();
            selectTab(next, true);
        }
    });

});


/* =========================================
   EMISSIONS PREDICTOR
========================================= */

async function predictEmissions(input) {

    // Connect to a real prediction API when configured.

    if (CONFIG.predictEndpoint) {

        const response = await fetch(CONFIG.predictEndpoint, {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(input)
        });

        if (!response.ok) {
            throw new Error(
                'Prediction service returned ' + response.status
            );
        }

        const data = await response.json();

        if (
            typeof data.predicted_tco2e !== 'number' ||
            !Number.isFinite(data.predicted_tco2e) ||
            data.predicted_tco2e < 0
        ) {
            throw new Error('Invalid prediction response.');
        }

        return {
            value: data.predicted_tco2e,
            source: 'Backend model API'
        };
    }

    // Illustrative placeholder formula.
    // This is NOT a trained machine learning model.

    const value = (
        input.production_tonnes * 0.35 +
        input.energy_mwh * 0.42 +
        input.export_distance_km * 0.02
    ) / 1000 * 10;

    return {
        value,
        source: 'Placeholder formula (demo only, not a trained model)'
    };
}


const fields = [
    ['d1', 'e1', 'Production', 'production_tonnes'],
    ['d2', 'e2', 'Energy', 'energy_mwh'],
    ['d3', 'e3', 'Export distance', 'export_distance_km']
];


$('pf').addEventListener('submit', async event => {

    event.preventDefault();

    const output = $('result');
    const button = $('calc');

    const input = {};

    let valid = true;

    fields.forEach(([id, errorId, label, key]) => {

        const element = $(id);
        const raw = element.value.trim();
        const number = Number(raw);

        let message = '';

        if (raw === '') {
            message = label + ' is required.';
        } else if (!Number.isFinite(number)) {
            message = 'Enter a valid number.';
        } else if (number < 0) {
            message = label + ' cannot be negative.';
        } else if (number > 1e9) {
            message = 'Value is too large.';
        }

        $(errorId).textContent = message;

        element.setAttribute(
            'aria-invalid',
            message ? 'true' : 'false'
        );

        if (message) {
            valid = false;
        } else {
            input[key] = number;
        }

    });


    if (!valid) {
        output.hidden = true;
        return;
    }


    button.disabled = true;
    button.textContent = 'Calculating...';

    output.hidden = false;
    output.className = 'result';
    output.replaceChildren();


    try {

        const result = await predictEmissions(input);

        const aboveThreshold =
            result.value > CONFIG.demoThresholdTCO2e;


        output.className = 'result ' +
            (aboveThreshold ? 'warn' : 'ok');


        const value = document.createElement('div');
        value.className = 'val';

        value.textContent = result.value.toFixed(1) + ' ';

        const unit = document.createElement('small');

        unit.textContent = 'tCO₂e (illustrative)';

        value.appendChild(unit);


        const message = document.createElement('div');
        message.className = 'st';

        message.textContent = aboveThreshold
            ? '⚠ Above the demo threshold of ' +
              CONFIG.demoThresholdTCO2e +
              ' tCO₂e. In a real product this would flag possible misalignment with SDGs 9, 12 and 13.'
            : '✓ Below the demo threshold of ' +
              CONFIG.demoThresholdTCO2e +
              ' tCO₂e.';


        const source = document.createElement('div');
        source.className = 'src';

        source.textContent =
            'Source: ' + result.source +
            '. The threshold is arbitrary and for demonstration only, not a scientific limit.';


        output.append(value, message, source);


    } catch (error) {

        output.className = 'result warn';

        output.textContent =
            'Could not get a prediction: ' + error.message;

    } finally {

        button.disabled = false;
        button.textContent = 'Predict emissions';

    }

});


/* =========================================
   WAITLIST - SUPABASE INTEGRATION
========================================= */

const waitlistForm = $('wl');
const waitlistButton = $('wbtn');
const waitlistStatus = $('wstatus');

const waitlistName = $('n');
const waitlistEmail = $('em');
const waitlistRole = $('r');

let isSubmitting = false;


// Hide demo mode notice because the database is connected.
$('demonote').hidden = true;


function showWaitlistStatus(type, message) {

    waitlistStatus.hidden = false;

    waitlistStatus.className = 'wstatus ' + type;

    waitlistStatus.textContent = message;

}


function setWaitlistError(id, errorId, message) {

    const element = $(id);

    $(errorId).textContent = message;

    element.setAttribute(
        'aria-invalid',
        message ? 'true' : 'false'
    );

    return !message;

}


// Validate waitlist form.
function validateWaitlist(name, email, role) {

    let valid = true;


    valid = setWaitlistError(
        'n',
        'en',
        name.length < 2 || name.length > 100
            ? 'Name must contain between 2 and 100 characters.'
            : /[0-9<>]/.test(name)
                ? 'Please enter a valid name.'
                : ''
    ) && valid;


    valid = setWaitlistError(
        'em',
        'ee',
        !email
            ? 'Email is required.'
            : email.length > 254
                ? 'Email address is too long.'
                : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
                    ? ''
                    : 'Please enter a valid email address.'
    ) && valid;


    const allowedRoles = [
        'Factory owner',
        'Exporter',
        'Auditor / bank',
        'Investor',
        'Other'
    ];

    valid = setWaitlistError(
        'r',
        'er',
        allowedRoles.includes(role)
            ? ''
            : 'Please select a valid role.'
    ) && valid;


    return valid;

}


// Submit registration to Supabase.
waitlistForm.addEventListener('submit', async event => {

    event.preventDefault();

    if (isSubmitting) {
        return;
    }


    const name = waitlistName.value.trim();

    const email = waitlistEmail.value.trim().toLowerCase();

    const role = waitlistRole.value;


    // Validate fields.
    if (!validateWaitlist(name, email, role)) {

        waitlistStatus.hidden = true;

        return;

    }


    // Start loading state.
    isSubmitting = true;

    waitlistButton.disabled = true;

    waitlistButton.textContent = 'Submitting...';

    waitlistStatus.hidden = true;


    try {

        // Insert registration into Supabase.
        const { error } = await supabaseClient
            .from('waitlist')
            .insert([
                {
                    name: name,
                    email: email,
                    role: role
                }
            ]);


        if (error) {

            // Duplicate email.
            if (error.code === '23505') {

                throw new Error(
                    'This email is already registered on our waitlist.'
                );

            }

            // Database / network error.
            throw error;

        }


        // Successful registration.
        showWaitlistStatus(
            'ok',
            'Thank you, ' +
            name.split(' ')[0] +
            '! You are successfully registered for the OmniScope AI waitlist.'
        );


        // Clear form after successful submission.
        waitlistForm.reset();


        // Clear previous validation errors.
        ['n', 'em', 'r'].forEach(id => {

            $(id).setAttribute('aria-invalid', 'false');

        });

        ['en', 'ee', 'er'].forEach(id => {

            $(id).textContent = '';

        });


    } catch (error) {

        console.error('OmniScope AI Waitlist Error:', error);


        if (
            error.message ===
            'This email is already registered on our waitlist.'
        ) {

            showWaitlistStatus(
                'err2',
                error.message
            );

        } else {

            showWaitlistStatus(
                'err2',
                'Sorry, we could not complete your registration. Please try again later.'
            );

        }

    } finally {

        // Restore button.
        isSubmitting = false;

        waitlistButton.disabled = false;

        waitlistButton.textContent = 'Join waitlist';

    }

});
