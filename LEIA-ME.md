# Divino Saber · App Android da SDS

App bíblico da Sociedade do Divino Saber: Mente (pensadores e matemáticos), Espírito (Escritura pela lente do Open Codex), Corpo (práticas) e Diário do seguidor.

- Funciona 100% offline. Textos, fontes e símbolos estão dentro do app.
- O diário fica guardado só no aparelho do seguidor. Nada é enviado para a internet.
- Android 8.0 ou superior (minSdk 26). Alvo Android 16 (API 36), exigido pelo Google Play desde 31/08/2026.

## Como o projeto está organizado

```
app/src/main/assets/www/index.html   todo o conteúdo e a interface (editar aqui)
app/src/main/assets/www/fonts/       EB Garamond e Inter (licença OFL)
app/src/main/java/.../MainActivity.java   casca nativa (WebView, botão voltar, barras)
app/src/main/res/                    ícone, cores, tema claro e escuro
.github/workflows/android.yml        gera o APK automaticamente no GitHub
```

Para mudar versículos, pensadores, práticas ou exercícios, edite os blocos `C`, `PR` e `EX` dentro do `index.html`. Depois gere um novo APK.

## Caminho 1: Android Studio (no seu computador)

1. Instale o Android Studio (developer.android.com/studio).
2. File > Open e escolha a pasta `divino-saber-android`.
3. Aguarde a sincronização do Gradle (baixa o SDK 36 na primeira vez).
4. Conecte o celular com a Depuração USB ligada e clique em Run. Ou use Build > Build APK(s).

## Caminho 2: GitHub, sem instalar nada

1. Crie um repositório no GitHub e envie esta pasta inteira.
2. Abra a aba Actions. O fluxo "Gerar APK" roda sozinho a cada envio para `main`.
3. Ao terminar, baixe o artefato `DivinoSaber-debug-apk`, envie o arquivo para o celular e instale (permita "instalar apps desconhecidos").

## Publicar no Google Play

1. Crie a conta de desenvolvedor no Play Console (taxa única de US$ 25).
2. Gere a chave de assinatura uma única vez e guarde-a com segurança (se perder, não consegue atualizar o app):
   `keytool -genkey -v -keystore sds-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias sds`
3. Crie `keystore.properties` na raiz do projeto (ele não vai para o Git):
   ```
   storeFile=sds-release.jks
   storePassword=SUA_SENHA
   keyAlias=sds
   keyPassword=SUA_SENHA
   ```
4. Gere o pacote: `./gradlew bundleRelease` e envie `app/build/outputs/bundle/release/app-release.aab` ao Play Console.
5. Contas pessoais novas precisam de um teste fechado com testadores antes da produção. Os seguidores da SDS podem ser esses testadores.
6. Antes de publicar, confirme o identificador `org.sds.divinosaber` em `app/build.gradle`. Depois da primeira publicação ele não pode mais mudar.

## A cada nova versão

Aumente `versionCode` (1, 2, 3...) e `versionName` em `app/build.gradle`.
