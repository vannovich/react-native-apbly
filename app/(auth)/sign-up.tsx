import { Text, View } from "react-native";
import React, { Component } from "react";
import { Link } from "expo-router";

export default class SignUp extends Component {
  render() {
    return (
      <View>
        <Text>SignUp</Text>
        <Link href="/(auth)/sign-in">Sign In</Link>
      </View>
    );
  }
}
