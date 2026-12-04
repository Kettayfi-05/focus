import React from 'react';
import { View, Text, Button } from 'react-native';

export default function Compteur() {
  let count = 0;

  return (
    <View style={{ alignItems: 'center', gap: 16, padding: 16 }}>
      <Text style={{ fontSize: 56, fontWeight: 'bold' }}>
        {count}
      </Text>

      <Button
        title="+1"
        onPress={() => {
          count = count + 1;
          console.log(count);
        }}
      />
    </View>
  );
}