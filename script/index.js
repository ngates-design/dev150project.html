const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    const validatedFields = contactForm.querySelectorAll("input, textarea");

    function updateFieldError(field) {
        const errorMessage = document.getElementById(`${field.id}-error`);
        let message = "";

        if (field.validity.valueMissing) {
            message = field.id === "email"
                ? "Please enter your email address."
                : "Please enter your phone number.";
        } else if (field.validity.typeMismatch) {
            message = "Enter a valid email address.";
        } else if (field.validity.patternMismatch) {
            message = "Enter a phone number in this format: 518-000-0000.";
        } else if (field.validity.tooShort) {
            message = `Enter at least ${field.minLength} characters.`;
        } else if (field.validity.tooLong) {
            message = `Enter no more than ${field.maxLength} characters.`;
        } else if (field.validity.badInput) {
            message = "Enter a valid date.";
        }

        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.hidden = !message;
        }
        field.setAttribute("aria-invalid", String(Boolean(message)));
    }

    validatedFields.forEach((field) => {
        field.addEventListener("invalid", () => updateFieldError(field));
        field.addEventListener("input", () => {
            if (field.getAttribute("aria-invalid") === "true") {
                updateFieldError(field);
            }
        });
        field.addEventListener("change", () => {
            if (field.getAttribute("aria-invalid") === "true") {
                updateFieldError(field);
            }
        });
    });

    contactForm.addEventListener("reset", () => {
        validatedFields.forEach((field) => {
            const errorMessage = document.getElementById(`${field.id}-error`);
            if (errorMessage) {
                errorMessage.textContent = "";
                errorMessage.hidden = true;
            }
            field.setAttribute("aria-invalid", "false");
        });
    });
}

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("nav ul");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.textContent = isOpen ? "✕ Close" : "☰ Menu";
    });
}

const mytext = document.getElementById("mytext");
const mysubmit = document.getElementById("sub");
const result = document.getElementById("resultelm");
let age;

if (mysubmit && mytext && result) {
    mysubmit.onclick = function () {
        age = mytext.value;
        age = Number(age);

        if (age >= 40) {
            result.textContent = `you are TOO OLD`;
        } else if (age == 0) {
            result.textContent = `you cant enter, born alert`;
        } else if (age >= 18) {
            result.textContent = `you may enter`;
        } else if (age < 0) {
            result.textContent = `your age can be below 0`;
        } else {
            result.textContent = `you must be 18+ to enter this site`;
        }
    };
}

const nmaput = document.getElementById("inputna");
const welcomeParagraph = document.getElementById("inputpar");

if (nmaput && welcomeParagraph) {
    nmaput.addEventListener("input", () => {
        const name = nmaput.value.trim();
        welcomeParagraph.textContent = name ? `Welcome ${name} to my page `  : "";
    });
}



    // ==========================================
    // 1. DOM MANIPULATION: Dynamic Task List
    // ==========================================
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const listStatus = document.getElementById('list-status');

//Handle adding a new item (works via Enter key in input or Space/Enter on button)
    taskForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const taskText = taskInput.value.trim();
      if (!taskText) return;

      // Create new DOM elements
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = taskText;

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'delete-btn';
      deleteBtn.textContent = 'Delete';
      // Specific aria-label gives context to keyboard/screen-reader users
      deleteBtn.setAttribute('aria-label', `Delete ${taskText}`);

      li.appendChild(span);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);

      // Announce change and reset input focus
      listStatus.textContent = `Added task: ${taskText}`;
      taskInput.value = '';
      taskInput.focus();
    });

    // Event delegation for deleting items
    taskList.addEventListener('click', (event) => {
      if (event.target.classList.contains('delete-btn')) {
        const listItem = event.target.closest('li');
        const taskName = listItem.querySelector('span').textContent;
        
        listItem.remove();
        listStatus.textContent = `Deleted task: ${taskName}`;
        
        // Manage focus cleanly so keyboard users aren't dropped back to the top of the page
        const nextDeleteBtn = taskList.querySelector('.delete-btn');
        if (nextDeleteBtn) {
          nextDeleteBtn.focus();
        } else {
          taskInput.focus();
        }
      }
    });