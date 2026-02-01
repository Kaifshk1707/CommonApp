import Button from "@/src/components/atoms/Buttons";
import FormInput from "@/src/components/atoms/Input";
import AuthTemplate from "@/src/components/templates/AuthTemplate";

export default function LoginScreen() {
  return (
    <AuthTemplate>
      <FormInput placeholder="Email" />
      <FormInput placeholder="Password" secureTextEntry />
      <Button title="Login" />
    </AuthTemplate>
  );
}
