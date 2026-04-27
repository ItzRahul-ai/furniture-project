import { useEffect, useMemo, useState } from 'react';
import InputField from './InputField';

const ReUseAbleCom = ({
  title = "Login",
  description = "Enter your credentials to access your private studio.",
  fields = [
    { label: "Username", type: "text", id: "UserName", name: "UserName" },
    { label: "Email", type: "email", id: "email", name: "email" },
    { label: "Password", type: "password", id: "password", name: "password" },
  ],
  buttonText = "Login",
  bottomText = "I don't have an account.",
  bottomButton = "Sign Up",
  onBottomButtonClick,
  onSubmit,
}) => {
  const defaultValues = useMemo(
    () =>
      fields.reduce((acc, field) => {
        acc[field.name] = "";
        return acc;
      }, {}),
    [fields],
  );

  const [values, setValues] = useState(defaultValues);

  useEffect(() => {
    setValues(defaultValues);
  }, [defaultValues]);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (onSubmit) {
      onSubmit(values);
    }
  };

  return (
    <form onSubmit={handleSubmit} className='lg:mb-100 px-4 py-6 flex flex-col gap-4 '>
      <h1 className="noto-serif text-4xl font-semibold">{title}</h1>
      <span className='poppins text-sm mb-5'>{description}</span>
      {fields.map((field) => (
        <InputField
          key={field.id}
          label={field.label}
          type={field.type}
          id={field.id}
          name={field.name}
          value={values[field.name] || ''}
          onChange={handleFieldChange}
        />
      ))}
      <button type='submit' className='mt-10 cursor-pointer w-full bg-black/90 rounded-lg py-3 noto-serif text-xl text-white hover:bg-black/80'>{buttonText}</button>
      <div className='text-sm poppins w-full flex justify-center gap-1'>
        <span>{bottomText}</span>
        <button className='cursor-pointer' type="button" onClick={onBottomButtonClick}>{bottomButton}</button>
      </div>
    </form>
  );
};

export default ReUseAbleCom;

