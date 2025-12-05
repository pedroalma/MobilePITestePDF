import React, { useState } from 'react';
import { StyleSheet, View, Dimensions, Button, Text } from 'react-native';
import Pdf from 'react-native-pdf';
import RNFetchBlob from 'react-native-blob-util';

export default function TestePdf() {
  const [localPath, setLocalPath] = useState(null);
  const [debugPath, setDebugPath] = useState('');

  const baixarPDF = async () => {
    try {
      const url = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
      const destino = RNFetchBlob.fs.dirs.CacheDir + '/arquivo_base64.pdf';

      // 1) BAIXA COMO BASE64
      const base64 = await RNFetchBlob.fetch('GET', url)
        .then(res => res.base64());

      // 2) SALVA O PDF **CORRETO**
      await RNFetchBlob.fs.writeFile(destino, base64, 'base64');

      const finalPath = 'file:///' + destino;

      console.log("PDF salvo em:", finalPath);
      setDebugPath(finalPath);
      setLocalPath(finalPath);

    } catch (err) {
      console.log('Erro:', err);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="BAIXAR PDF" onPress={baixarPDF} />

      <Text style={{ padding: 10, fontSize: 12 }}>
        PATH: {debugPath}
      </Text>

      {localPath && (
        <Pdf
          source={{ uri: localPath }}
          trustAllCerts={true}
          cache={true}
          enablePaging={false}
          onLoadComplete={(pages) => console.log("Páginas:", pages)}
          onError={(e) => console.log("ERRO PDF:", e)}
          style={styles.pdf}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  pdf: {
    flex: 1,
    width: Dimensions.get('window').width,
  },
});