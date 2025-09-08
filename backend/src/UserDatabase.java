import java.util.*;

public class UserDatabase {
    private static Map<String, User> users = new HashMap<>();

    public static boolean register(String username, String password, String email) {
        if (users.containsKey(username)) {
            return false; // already exists
        }
        users.put(username, new User(username, password, email));
        return true;
    }

    public static User login(String username, String password) {
        User user = users.get(username);
        if (user != null && user.getPassword().equals(password)) {
            return user;
        }
        return null;
    }
}
