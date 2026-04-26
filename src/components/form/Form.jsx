import { FormProvider } from "react-hook-form";

export default function Form({ methods, onSubmit, children, ...rest }) {
  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} {...rest}>
        {children}
      </form>
    </FormProvider>
  );
}
