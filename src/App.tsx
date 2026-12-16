import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import FormField from "./components/FormField";

interface RegistrationFormData {
  fullname: string;
  email: string;
  telephone: string;
  password: string;
  confirmPassword: string;
  dob: string;
  gender: string;
  course: string;
  reason: string;
  terms: boolean;
}

function App() {

  // STATE
 const [formData, setFormData] = useState<RegistrationFormData>({
  fullname: "",
  email: "",
  telephone: "",
  password: "",
  confirmPassword: "",
  dob: "",
  gender: "",
  course: "",
  reason: "",
  terms: false,
});

const handleChange = (
  event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) => {
  const { name, value, type } = event.target;

  setFormData((prevData) => ({
    ...prevData,
    [name]:
      type === "checkbox"
        ? (event.target as HTMLInputElement).checked
        : value,
  }));
};

// REGEX VALIDATION

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRegex =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const confirmPasswordRegex = passwordRegex;

  // EVENT HANDLER
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  if (!emailRegex.test(formData.email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!passwordRegex.test(formData.password)) {
    alert("Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.");
    return;
  }

  if (!confirmPasswordRegex.test(formData.confirmPassword)) {
  alert("Confirm password does not meet the requirements.");
  return;
}

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  if (!confirmPasswordRegex.test(formData.confirmPassword)) {
  alert("Confirm password does not meet the password requirements.");
  return;
}

if (formData.password !== formData.confirmPassword) {
  alert("Passwords do not match!");
  return;
}

  console.log(formData);

  alert("Registration submitted successfully!");
};

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">

      <div className="bg-white w-full max-w-3xl p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-blue-900 mb-2">
          Student Registration
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Fill in your information to register.
        </p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

     
          <FormField label="Full Name">
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </FormField>



          <FormField label="Email Address">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </FormField>

       

          <FormField label="Phone Number">
            <input
              type="tel"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
              className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </FormField>

        

          <FormField label="Password">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </FormField>

        
{/* CONFIRM PASSWORD */}
<FormField label="Confirm Password">
  <input
    type="password"
    name="confirmPassword"
    value={formData.confirmPassword}
    onChange={handleChange}
    placeholder="Re-enter your password"
    required
    pattern="(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}"
    title="Must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character."
    className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
  />
</FormField>
         
         <FormField label="Date of Birth">
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
              className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </FormField>

          

          <FormField label="Gender">
            <div className="flex gap-6 items-center h-12">

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                  required
                />
                Male
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>

            </div>
          </FormField>

         

          <FormField label="Select Course">
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              required
              className="border rounded-lg p-3 w-full bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Choose a course</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Medicine">Medicine</option>
              <option value="Engineering">Engineering</option>
              <option value="Biochemistry">Biochemistry</option>
            </select>
          </FormField>

          
          <div className="md:col-span-2">
            <FormField label="Why do you want to study this course?">
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                rows={4}
                placeholder="Write your answer here..."
                required
                className="border rounded-lg p-3 w-full resize-none focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </FormField>
          </div>

         

          <div className="md:col-span-2 flex items-center gap-3">
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              required
              className="w-4 h-4 accent-blue-900"
            />

            <label className="text-sm text-gray-600">
              I agree to the Terms and Conditions.
            </label>
          </div>

         
         
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-900 text-white font-semibold p-3 rounded-lg hover:bg-blue-700 transition"
            >
              Submit Registration
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default App;