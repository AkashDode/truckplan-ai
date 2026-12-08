FROM eclipse-temurin:21-jre

COPY target/truckplan-ai.war app.war

EXPOSE 8080

ENTRYPOINT ["java","-jar","app.war"]