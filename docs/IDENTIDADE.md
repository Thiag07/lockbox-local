# Perfil independente do Lockbox Fork

O fork Windows usa o identificador `com.thiag07.lockboxfork` e o nome visível
**Lockbox Fork**. O banco fica em
`%LOCALAPPDATA%\com.thiag07.lockboxfork\lockbox_secure.db`, resolvido pela API
`app_local_data_dir` do Tauri. O perfil WebView2, incluindo preferências, também
usa a identidade do fork.

O aplicativo começa sem senha mestra e sem cofres. Não copia, renomeia, migra
ou remove arquivos do perfil `com.lockbox.local` do original. A migração
automática de arquivos antigos foi retirada. Se o diretório do fork não puder
ser usado, a abertura falha; não há fallback para a pasta atual ou para o original.
Uma verificação na inicialização também rejeita identificadores diferentes do
exclusivo do fork.

Os testes automatizados usam dados fictícios em diretórios temporários e
verificam isolamento, persistência, preservação de arquivos antigos e falha
sem fallback. Executar após o build frontend:

```powershell
cargo test --locked --release --manifest-path src-tauri/Cargo.toml
```

`Cargo.lock` e `package-lock.json` ficam versionados; o CI usa `--locked` no Rust.
Ao atualizar o Tauri, mantenha a versão menor de `tauri` alinhada à de
`@tauri-apps/api`, e as versões dos plugins Rust/npm iguais, conforme a
[documentação do Tauri](https://v2.tauri.app/develop/updating-dependencies/#sync-npm-packages-and-cargo-crates-versions).

Não há opção na interface para voltar a compartilhar os dados. Essa separação
não é irreversível: quem controlar o código e recompilá-lo pode mudar a identidade
ou o caminho de armazenamento. Também não protege contra alterações externas
feitas por quem tem acesso aos arquivos do próprio usuário. Uma instrução ao
agente não torna essa configuração tecnicamente permanente.

Cópias deste mesmo fork usam o perfil do fork. A separação é entre o fork e o
original, não entre cada cópia do executável. O portátil antigo chamado
`Lockbox Local.exe` continua usando o perfil original; use o novo `Lockbox Fork.exe`.
