@Data
@AllArgsConstructor
public class ApiResponse<T> {
    private boolean success;
    private T data;
}
