# comandos.md

# sempre executar antes de rodar a aplicação
netstat -ano | grep 8003 | awk '{print $5}' | xargs -n1 taskkill -F -PID 

# rodar a aplicacao
mvn spring-boot:run

# docker
somente executar comandos docker atraves do wsl